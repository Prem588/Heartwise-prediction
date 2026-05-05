import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, ComposedChart
} from "recharts";
import {
  Users, AlertCircle, Database, Zap, TrendingUp, Heart,
  LayoutDashboard, Search, FileText, Share2, Play, Cpu,
  ChevronRight, Activity, Brain, ShieldCheck, X, Layout,
  BarChart3, List, Home
} from "lucide-react";
import { mockPatients, datasetStats } from "../data/mockPatients";
import { allFeatures, ssaStats, getFeatureImportanceData } from "../utils/ssaAlgorithm";
import Prediction from "./Prediction";
import Analytics from "./Analytics";
import LandingPage from "./LandingPage";
import FeatureSelection from "./FeatureSelection";
import Records from "./Records";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showDemo, setShowDemo] = useState(false);
  const [demoTab, setDemoTab] = useState("landing");

  const riskDistribution = [
    { name: "Low Risk", value: 45, color: "#2dd4bf" },
    { name: "Medium Risk", value: 30, color: "#3b82f6" },
    { name: "High Risk", value: 25, color: "#f43f5e" },
  ];

  const comparisonData = [
    { name: "PSO", accuracy: 84.2, precision: 0.81, recall: 0.79, f1: 0.80 },
    { name: "GA", accuracy: 82.5, precision: 0.78, recall: 0.76, f1: 0.77 },
    { name: "GWO", accuracy: 87.1, precision: 0.84, recall: 0.82, f1: 0.83 },
    { name: "SSA (Imp)", accuracy: 92.7, precision: 0.91, recall: 0.90, f1: 0.91 },
  ];

  const convergenceData = [
    { iter: 0, loss: 0.85, acc: 65 },
    { iter: 10, loss: 0.62, acc: 72 },
    { iter: 20, loss: 0.45, acc: 81 },
    { iter: 30, loss: 0.32, acc: 88 },
    { iter: 40, loss: 0.21, acc: 91 },
    { iter: 50, loss: 0.18, acc: 92.7 },
  ];

  const featureImportance = getFeatureImportanceData().slice(0, 4);

  if (showDemo) {
    const demoTabs = [
      { id: "landing", label: "Home", icon: Home },
      { id: "analytics", label: "Analytics", icon: BarChart3 },
      { id: "algorithm", label: "Algorithm", icon: Cpu },
      { id: "prediction", label: "Predict", icon: Zap },
      { id: "records", label: "Records", icon: List },
    ];

    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-white flex flex-col">
        {/* Demo Sub-Navbar */}
        <div className="sticky top-0 z-50 glass border-b border-white/10 px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-6">
              <button
                onClick={() => setShowDemo(false)}
                className="p-2 rounded-xl bg-primary text-white hover:bg-primary-dark transition-all"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
                {demoTabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setDemoTab(t.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${demoTab === t.id ? "bg-primary text-white" : "text-slate-500 hover:text-white"}`}
                  >
                    <t.icon size={14} /> {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold tracking-widest uppercase">
              <Play size={10} fill="currentColor" /> Live Demo Mode
            </div>
          </div>
        </div>

        {/* Demo Content Area */}
        <div className="flex-grow max-w-7xl mx-auto w-full px-4 py-8">
          <AnimatePresence mode="wait">
            {demoTab === "landing" && <motion.div key="landing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><LandingPage /></motion.div>}
            {demoTab === "analytics" && <motion.div key="analytics" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Analytics /></motion.div>}
            {demoTab === "algorithm" && <motion.div key="algorithm" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><FeatureSelection /></motion.div>}
            {demoTab === "prediction" && <motion.div key="prediction" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Prediction /></motion.div>}
            {demoTab === "records" && <motion.div key="records" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Records /></motion.div>}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] dark:bg-[#020617] text-slate-900 dark:text-white transition-colors duration-300 pb-20">
      {/* Header Area */}
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-primary to-blue-500 flex items-center justify-center shadow-lg shadow-primary/20">
              <Brain className="text-white h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold tracking-tight">
                HeartWise - <span className="text-primary">Temporal Metrics DashBoard</span>
              </h1>
              <p className="text-slate-500 text-sm font-medium">Improved Squirrel Search Optimization for Heart Disease Analytics</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 p-1 rounded-full border border-slate-200 dark:border-white/10">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === "dashboard" ? "bg-primary text-white shadow-lg" : "text-slate-500 hover:text-primary"}`}
            >
              <LayoutDashboard size={18} /> DASHBOARD
            </button>
            <button
              onClick={() => setActiveTab("research")}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === "research" ? "bg-primary text-white shadow-lg" : "text-slate-500 hover:text-primary"}`}
            >
              <Search size={18} /> RESEARCH
            </button>
          </div>
        </header>

        {activeTab === "dashboard" ? (
          <div className="space-y-8">
            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "OVERALL ACCURACY", value: "92.7%", sub: "High-performance multimodal performance", icon: Activity, color: "text-primary" },
                { label: "OVERALL F1 SCORE", value: "0.92", sub: "Balanced precision-recall quality", icon: FileText, color: "text-blue-400" },
                { label: "DATASETS COVERED", value: "3", sub: "Cleveland, Framingham, UCI", icon: Database, color: "text-indigo-400" },
                { label: "BEST MODEL", value: "SSA-Proposed", sub: "Temporal Squirrel Optimization", icon: Zap, color: "text-amber-400" },
              ].map((stat, i) => (
                <div key={i} className="tech-card p-6 flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-[10px] font-bold text-slate-500 tracking-widest">{stat.label}</div>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-display font-bold">{stat.value}</div>
                    <div className="w-10 h-10 rounded-full border-4 border-slate-100 dark:border-white/5 border-t-primary flex items-center justify-center text-[10px] font-bold">
                      92%
                    </div>
                  </div>
                  <div className="mt-4 text-[10px] text-slate-500 font-medium">{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* Proof of Concept Section */}
            <div className="text-center py-8">
              <h2 className="text-sm font-bold tracking-[0.2em] text-slate-500 mb-6">PROOF OF CONCEPT</h2>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                href="/final-year-report.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="tech-button flex items-center gap-2"
                >
                  <FileText size={16} /> Final Project Report
                  </a>
                  <a
                  href="/publication-report.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tech-button flex items-center gap-2"
                  >
                    <Share2 size={16} /> Publication Report
                    </a>
                <button
                  onClick={() => setShowDemo(true)}
                  className="tech-button bg-primary/20 border-primary/40 text-primary hover:bg-primary hover:text-white"
                >
                  <Play size={16} fill="currentColor" /> Project Demo
                </button>
              </div>
            </div>

            {/* Main Charts Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Dataset Performance */}
              <div className="tech-card p-8">
                <h3 className="text-sm font-bold tracking-wider mb-8 text-slate-500 uppercase">Dataset-Wise Performance</h3>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { name: "Cleveland", acc: "91.8%", f1: "0.89", samples: "303 samples" },
                    { name: "Framingham", acc: "88.7%", f1: "0.85", samples: "4,240 samples" },
                    { name: "Statlog", acc: "86.2%", f1: "0.82", samples: "270 samples" },
                  ].map((d) => (
                    <div key={d.name} className="text-center p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/10">
                      <div className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary mx-auto mb-3 flex items-center justify-center">
                        <span className="text-[10px] font-bold">{d.acc}</span>
                      </div>
                      <div className="text-xs font-bold mb-1">{d.name}</div>
                      <div className="text-[10px] text-slate-500">F1: {d.f1}</div>
                      <div className="text-[10px] text-slate-500">{d.samples}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Model Comparison Chart */}
              <div className="tech-card p-8">
                <h3 className="text-sm font-bold tracking-wider mb-8 text-slate-500 uppercase">Model Comparison</h3>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={comparisonData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '10px' }} />
                      <YAxis axisLine={false} tickLine={false} style={{ fontSize: '10px' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0a0f1e', border: 'none', borderRadius: '12px' }} />
                      <Bar dataKey="accuracy" fill="var(--color-primary)" radius={[4, 4, 0, 0]} barSize={30} />
                      <Line type="monotone" dataKey="f1" stroke="#f43f5e" strokeWidth={3} dot={{ fill: '#f43f5e', r: 4 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Ranking List */}
              <div className="tech-card p-8">
                <h3 className="text-sm font-bold tracking-wider mb-8 text-slate-500 uppercase">Feature Importance Ranking</h3>
                <div className="space-y-4">
                  {featureImportance.map((f, i) => (
                    <div key={f.name} className="flex items-center gap-4 group">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${i === 0 ? "bg-amber-400 text-slate-900" : "bg-slate-100 dark:bg-white/10"}`}>
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-bold">{f.name}</span>
                          <span className="text-xs font-mono text-primary">{f.score}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${f.score}%` }}
                            className={`h-full ${i === 0 ? "bg-primary" : "bg-blue-400"}`}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Confusion Matrix Table */}
              <div className="tech-card p-8">
                <h3 className="text-sm font-bold tracking-wider mb-8 text-slate-500 uppercase">Confusion Matrix (Proposed Model)</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-center border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-white/5">
                        <th className="p-3 text-[10px] font-bold text-slate-500">Actual / Predicted</th>
                        <th className="p-3 text-[10px] font-bold text-slate-500">Low Risk</th>
                        <th className="p-3 text-[10px] font-bold text-slate-500">Medium Risk</th>
                        <th className="p-3 text-[10px] font-bold text-slate-500">High Risk</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs">
                      {[
                        { label: "Low Risk", values: [0.94, 0.04, 0.02] },
                        { label: "Medium Risk", values: [0.05, 0.91, 0.04] },
                        { label: "High Risk", values: [0.02, 0.03, 0.95] },
                      ].map((row, i) => (
                        <tr key={i} className="border-t border-slate-100 dark:border-white/5">
                          <td className="p-3 font-bold bg-slate-50 dark:bg-white/5">{row.label}</td>
                          {row.values.map((v, j) => (
                            <td key={j} className={`p-3 ${i === j ? "bg-primary/20 font-bold" : ""}`}>{v}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center py-4">
              <h2 className="text-sm font-bold tracking-[0.2em] text-slate-500 mb-2 uppercase">Backbone Model Comparison & Final Selection</h2>
              <p className="text-xs text-slate-400">Analysis of Metaheuristic Search Strategies for Feature Selection</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Search Strategy Comparison */}
              <div className="tech-card p-8 lg:col-span-2">
                <h3 className="text-sm font-bold tracking-wider mb-8 text-slate-500 uppercase">Algorithm Convergence Trend</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={convergenceData}>
                      <defs>
                        <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                      <XAxis dataKey="iter" label={{ value: 'Iterations', position: 'insideBottom', offset: -5, fontSize: 10 }} axisLine={false} tickLine={false} style={{ fontSize: 10 }} />
                      <YAxis axisLine={false} tickLine={false} style={{ fontSize: 10 }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0a0f1e', border: 'none', borderRadius: '12px' }} />
                      <Area type="monotone" dataKey="acc" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorAcc)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Algorithmic Logic Card */}
              <div className="tech-card p-8 bg-linear-to-br from-[#0a0f1e] to-slate-900 border-primary/20">
                <div className="bg-primary/20 w-10 h-10 rounded-lg flex items-center justify-center mb-6">
                  <Cpu className="text-primary h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold mb-4">SSA Optimization Logic</h3>
                <div className="space-y-4 mb-6">
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Inertia Weight</div>
                    <div className="text-xs font-mono text-primary">w(t) = w_max - (w_max-w_min)*t/T</div>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Chaos Map</div>
                    <div className="text-xs font-mono text-blue-400">x_n+1 = r * x_n * (1 - x_n)</div>
                  </div>
                </div>
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                  <div className="flex items-center gap-3 text-xs font-bold text-primary">
                    <Zap size={14} /> KEY RESEARCH INSIGHT
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">
                    Introduction of <span className="text-white font-bold">Tent Chaotic Maps</span> effectively avoids the local optima problem common in standard SSA.
                  </p>
                </div>
              </div>
            </div>

            {/* Architecture Diagram Visualization */}
            <div className="tech-card p-8">
              <div className="text-center mb-12">
                <h3 className="text-sm font-bold tracking-wider text-slate-500 uppercase">Improved SSA Feature Selection Architecture</h3>
                <div className="h-1 w-20 bg-primary mx-auto mt-2 rounded-full" />
              </div>

              <div className="relative max-w-5xl mx-auto py-16">
                {/* Architecture Flow */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10">
                  {[
                    { label: "Patient Data", sub: "14 Attributes", icon: Database },
                    { label: "Chaos Init", sub: "Population Gen", icon: Search },
                    { label: "Squirrel Search", sub: "Feature Subset", icon: Cpu },
                    { label: "Validation", sub: "CV-10 Fold", icon: ShieldCheck },
                    { label: "Optimal Model", sub: "92.7% Accuracy", icon: Heart },
                  ].map((step, i, arr) => (
                    <div key={i} className="flex flex-col items-center gap-4 relative">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className={`w-20 h-20 rounded-[2rem] bg-slate-100 dark:bg-white/5 border-2 ${i === 2 ? "border-primary shadow-2xl shadow-primary/20 bg-primary/5" : "border-slate-200 dark:border-white/10"} flex items-center justify-center`}
                      >
                        <step.icon className={`h-10 w-10 ${i === 2 ? "text-primary" : "text-slate-500"}`} />
                      </motion.div>
                      <div className="text-center">
                        <div className="text-[10px] font-bold text-white uppercase tracking-tighter">{step.label}</div>
                        <div className="text-[8px] text-slate-500 font-medium">{step.sub}</div>
                      </div>
                      {i < arr.length - 1 && (
                        <div className="hidden md:block absolute left-[100%] w-full h-[2px] top-10 -z-10 overflow-hidden">
                          <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: "100%" }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                            className="w-1/2 h-full bg-linear-to-r from-transparent via-primary/40 to-transparent"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 grid md:grid-cols-2 gap-8 pt-12 border-t border-white/5">
                <div className="p-8 border border-primary/10 bg-primary/5 rounded-3xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                      <Activity size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-primary tracking-widest">PERFORMANCE METRICS</div>
                      <div className="text-lg font-display font-bold">SSA-PROPOSED ENGINE</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "PRECISION", value: "0.91" },
                      { label: "RECALL", value: "0.90" },
                      { label: "F1-SCORE", value: "0.91" },
                      { label: "EXEC. TIME", value: "124ms" },
                    ].map((m) => (
                      <div key={m.label} className="p-4 bg-white dark:bg-white/5 rounded-2xl border border-white/5">
                        <div className="text-[10px] text-slate-500 font-bold mb-1">{m.label}</div>
                        <div className="text-lg font-bold">{m.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 border border-blue-500/10 bg-blue-500/5 rounded-3xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <Brain size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-blue-400 tracking-widest">RESEARCH SUMMARY</div>
                      <div className="text-lg font-display font-bold">CORE ARCHITECTURE</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    The research demonstrates that utilizing an <span className="text-white font-bold">Improved Squirrel Search Algorithm</span> for feature selection significantly enhances the predictive stability of ischemic heart disease models.
                    The system reduces feature redundancy by <span className="text-primary font-bold">35.7%</span> while maintaining a peak accuracy of <span className="text-white font-bold">92.7%</span> across multimodal datasets.
                  </p>
                  <button className="mt-6 flex items-center gap-2 text-xs font-bold text-blue-400 hover:underline">
                    DOWNLOAD RESEARCH PAPER <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Branding */}
      <div className="max-w-7xl mx-auto px-4 border-t border-slate-200 dark:border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <Brain className="text-primary h-6 w-6" />
          <div className="text-xs font-bold">
            HeartWise — <span className="text-slate-500">Temporal Metrics Dashboard</span>
            <div className="text-[10px] text-slate-600 font-medium">Squirrel Search Algorithm Research Project</div>
          </div>
        </div>
        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">
          Built with React - Vite - Recharts
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
