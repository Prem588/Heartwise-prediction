import { motion } from "framer-motion";
import { 
  PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from "recharts";
import { Users, AlertCircle, Database, Zap, TrendingUp, Heart } from "lucide-react";
import { mockPatients, datasetStats } from "../data/mockPatients";

const Analytics = () => {
  const riskDistribution = [
    { name: "Low Risk", value: 45, color: "#10b981" },
    { name: "Medium Risk", value: 30, color: "#f59e0b" },
    { name: "High Risk", value: 25, color: "#ef4444" },
  ];

  const ageDistribution = [
    { range: "20-30", count: 12 },
    { range: "31-40", count: 45 },
    { range: "41-50", count: 88 },
    { range: "51-60", count: 102 },
    { range: "61-70", count: 46 },
    { range: "70+", count: 10 },
  ];

  const trendData = [
    { name: "Jan", accuracy: 82 },
    { name: "Feb", accuracy: 84 },
    { name: "Mar", accuracy: 83 },
    { name: "Apr", accuracy: 87 },
    { name: "May", accuracy: 89 },
    { name: "Jun", accuracy: 92 },
  ];

  const stats = [
    { label: "Total Patients", value: datasetStats.totalPatients, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Missing Values", value: datasetStats.missingValues, icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: "Features Tracked", value: datasetStats.featureCount, icon: Database, color: "text-primary", bg: "bg-primary/10" },
    { label: "System Accuracy", value: "92.7%", icon: Zap, color: "text-green-500", bg: "bg-green-500/10" },
  ];

  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Analytics Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Dataset Overview and Patient Risk Distribution</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="tech-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} p-3 rounded-2xl`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm text-slate-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="tech-card p-8 lg:col-span-1">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Heart className="text-accent h-5 w-5" />Risk Distribution</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={riskDistribution} cx="50%" cy="50%" innerRadius={80} outerRadius={100} paddingAngle={8} dataKey="value">
                  {riskDistribution.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0a0f1e', border: 'none', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="tech-card p-8 lg:col-span-2">
          <h3 className="text-lg font-bold mb-6">Patient Age Demographics</h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="range" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#0a0f1e', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="count" fill="var(--color-primary)" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
