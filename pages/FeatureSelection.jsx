import { motion } from "framer-motion";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts";
import { Cpu, Target, FastForward, CheckCircle2, XCircle } from "lucide-react";
import { allFeatures, ssaStats, getFeatureImportanceData, getComparisonData } from "../utils/ssaAlgorithm";

const FeatureSelection = () => {
  const importanceData = getFeatureImportanceData();
  const comparisonData = getComparisonData();

  const metrics = [
    { label: "Original Features", value: ssaStats.originalFeatures, icon: Cpu, color: "text-slate-400" },
    { label: "Selected Features", value: ssaStats.selectedFeatures, icon: Target, color: "text-primary" },
    { label: "Reduction %", value: ssaStats.reductionPercentage + "%", icon: FastForward, color: "text-secondary" },
    { label: "Accuracy Gain", value: "+" + ssaStats.accuracyImprovement + "%", icon: CheckCircle2, color: "text-green-500" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-display font-bold mb-4">Squirrel Search Optimization</h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg">
          Visualizing how the Improved SSA filters clinical noise to identify the most significant cardiac risk indicators.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 rounded-2xl text-center"
          >
            <m.icon className={`h-8 w-8 mx-auto mb-4 ${m.color}`} />
            <div className="text-3xl font-bold mb-1">{m.value}</div>
            <div className="text-sm text-slate-500">{m.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Importance Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 rounded-[32px]"
        >
          <h3 className="text-xl font-bold mb-8">Feature Importance Ranking</h3>
          <div className="h-[450px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={importanceData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  width={120}
                  style={{ fontSize: '12px', fontWeight: 500 }}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '8px' }}
                />
                <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={24}>
                  {importanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Algorithm Comparison */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="glass-card p-8 rounded-[32px]">
            <h3 className="text-xl font-bold mb-8">Selected vs. Dropped Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {allFeatures.map((f) => (
                <div 
                  key={f.name}
                  className={`flex items-center justify-between p-4 rounded-2xl border ${
                    f.status === "Selected" 
                      ? "bg-primary/5 border-primary/20" 
                      : "bg-slate-500/5 border-slate-500/20 opacity-60"
                  }`}
                >
                  <span className="font-medium">{f.name}</span>
                  {f.status === "Selected" ? (
                    <CheckCircle2 size={18} className="text-primary" />
                  ) : (
                    <XCircle size={18} className="text-slate-500" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 rounded-[32px] bg-linear-to-br from-primary/10 to-secondary/10 border-primary/20">
            <h3 className="text-lg font-bold mb-4">Algorithm Efficiency</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
              Improved SSA utilizes a dynamic inertia weight and chaotic maps to prevent premature convergence, 
              resulting in a 4.2% higher accuracy with 18% fewer features.
            </p>
            <div className="flex items-center gap-8">
               <div>
                 <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Execution Time</div>
                 <div className="text-xl font-bold text-primary">{ssaStats.executionTime}</div>
               </div>
               <div>
                 <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Convergence</div>
                 <div className="text-xl font-bold text-secondary">Iter. 42</div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FeatureSelection;
