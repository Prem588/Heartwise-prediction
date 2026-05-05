import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, Activity, Thermometer, User, 
  ChevronRight, RefreshCw, AlertTriangle, CheckCircle, 
  Info, Cpu, ShieldCheck, Zap, ArrowLeft, BarChart3
} from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";

const Prediction = () => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    age: "",
    gender: "Male",
    cholesterol: "",
    bp: "",
    cp: "Typical Angina",
    ecg: "Normal",
    diabetes: "No",
    smoking: "No",
    heartRate: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateRisk = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate complex AI processing
    setTimeout(() => {
      let score = 0;
      if (parseInt(formData.age) > 55) score += 20;
      if (parseInt(formData.cholesterol) > 240) score += 25;
      if (parseInt(formData.bp) > 140) score += 20;
      if (formData.smoking === "Yes") score += 15;
      if (formData.diabetes === "Yes") score += 10;
      if (formData.cp === "Asymptomatic") score += 20;
      
      const riskLevel = score > 60 ? "High" : score > 30 ? "Medium" : "Low";
      const percentage = Math.min(score + Math.floor(Math.random() * 10), 99);
      
      // Feature contribution mock
      const contributions = [
        { name: "Age", value: parseInt(formData.age) > 55 ? 20 : 5 },
        { name: "Chol.", value: parseInt(formData.cholesterol) > 200 ? 25 : 5 },
        { name: "BP", value: parseInt(formData.bp) > 130 ? 20 : 5 },
        { name: "Habits", value: formData.smoking === "Yes" ? 15 : 2 },
      ].sort((a, b) => b.value - a.value);

      setResult({ level: riskLevel, percentage, contributions });
      setLoading(false);
    }, 3000);
  };

  const getRiskColor = (level) => {
    switch (level) {
      case "High": return "text-red-400";
      case "Medium": return "text-amber-400";
      default: return "text-primary";
    }
  };

  const categories = [
    { id: 1, name: "Vitals", icon: Activity },
    { id: 2, name: "Clinical", icon: ShieldCheck },
    { id: 3, name: "Habits", icon: Zap },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">SSA Analysis Engine</h1>
          <p className="text-slate-500 text-sm">Real-time Ischemic Heart Disease Prediction Module</p>
        </div>
        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
          {categories.map((c) => (
            <div 
              key={c.id}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${step === c.id ? "bg-primary text-white" : "text-slate-500"}`}
            >
              <c.icon size={14} /> {c.name}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Form Container */}
        <div className="lg:col-span-3">
          <form onSubmit={calculateRisk} className="tech-card p-8 min-h-[500px] flex flex-col">
            <div className="flex-grow">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Patient Age</label>
                      <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-primary transition-colors" />
                        <input
                          required
                          type="number"
                          name="age"
                          placeholder="e.g. 55"
                          className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary outline-hidden transition-all text-white placeholder:text-slate-600"
                          value={formData.age}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Biological Gender</label>
                      <select
                        name="gender"
                        className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary outline-hidden transition-all text-white appearance-none"
                        value={formData.gender}
                        onChange={handleInputChange}
                      >
                        <option value="Male" className="bg-slate-900">Male</option>
                        <option value="Female" className="bg-slate-900">Female</option>
                      </select>
                    </div>
                    <div className="space-y-4 md:col-span-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Max Heart Rate (bpm)</label>
                      <div className="relative group">
                        <Heart className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 group-focus-within:text-primary transition-colors" />
                        <input
                          required
                          type="number"
                          name="heartRate"
                          placeholder="e.g. 150"
                          className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary outline-hidden transition-all text-white placeholder:text-slate-600"
                          value={formData.heartRate}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Cholesterol (mg/dl)</label>
                      <input
                        required
                        type="number"
                        name="cholesterol"
                        placeholder="e.g. 240"
                        className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary outline-hidden transition-all text-white placeholder:text-slate-600"
                        value={formData.cholesterol}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Blood Pressure (mmHg)</label>
                      <input
                        required
                        type="number"
                        name="bp"
                        placeholder="e.g. 130"
                        className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary outline-hidden transition-all text-white placeholder:text-slate-600"
                        value={formData.bp}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-4 md:col-span-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Chest Pain Type</label>
                      <select
                        name="cp"
                        className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary outline-hidden transition-all text-white appearance-none"
                        value={formData.cp}
                        onChange={handleInputChange}
                      >
                        <option className="bg-slate-900">Typical Angina</option>
                        <option className="bg-slate-900">Atypical Angina</option>
                        <option className="bg-slate-900">Non-anginal</option>
                        <option className="bg-slate-900">Asymptomatic</option>
                      </select>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                     <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-4">
                           <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Smoking Status</label>
                           <div className="flex gap-4">
                              {["No", "Yes"].map(opt => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setFormData(p => ({ ...p, smoking: opt }))}
                                  className={`flex-1 py-4 rounded-2xl border transition-all font-bold ${formData.smoking === opt ? "bg-primary/20 border-primary text-primary" : "bg-white/5 border-white/10 text-slate-400"}`}
                                >
                                  {opt}
                                </button>
                              ))}
                           </div>
                        </div>
                        <div className="space-y-4">
                           <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Diabetes</label>
                           <div className="flex gap-4">
                              {["No", "Yes"].map(opt => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => setFormData(p => ({ ...p, diabetes: opt }))}
                                  className={`flex-1 py-4 rounded-2xl border transition-all font-bold ${formData.diabetes === opt ? "bg-primary/20 border-primary text-primary" : "bg-white/5 border-white/10 text-slate-400"}`}
                                >
                                  {opt}
                                </button>
                              ))}
                           </div>
                        </div>
                     </div>
                     <div className="p-6 bg-primary/5 border border-primary/20 rounded-2xl flex gap-4">
                        <Info className="text-primary shrink-0" size={20} />
                        <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-wider">
                           All input data is processed through the Improved Squirrel Search Optimization engine to identify the most significant features for high-accuracy prediction.
                        </p>
                     </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-12 flex justify-between gap-4">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(s => s - 1)}
                  className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-bold hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <ArrowLeft size={18} /> BACK
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep(s => s + 1)}
                  className="ml-auto px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary-dark shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
                >
                  CONTINUE <ChevronRight size={18} />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="ml-auto px-12 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary-dark shadow-lg shadow-primary/20 transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="animate-spin h-5 w-5" />
                      RUNNING SSA SCAN...
                    </>
                  ) : (
                    <>
                      EXECUTE PREDICTION <Zap size={18} fill="currentColor" />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Results / Insight Column */}
        <div className="lg:col-span-2 space-y-8">
           <AnimatePresence mode="wait">
              {!result && !loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="tech-card p-8 flex flex-col items-center justify-center min-h-[500px] border-dashed"
                >
                   <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative">
                      <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-ping" />
                      <Cpu className="text-slate-600 h-10 w-10" />
                   </div>
                   <h3 className="text-lg font-bold mb-2">Awaiting Input</h3>
                   <p className="text-xs text-slate-500 text-center max-w-[200px]">Complete the patient clinical profile to initiate predictive analysis.</p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="tech-card p-8 min-h-[500px] flex flex-col items-center justify-center"
                >
                   <div className="relative w-40 h-40 mb-8">
                      <div className="absolute inset-0 border-4 border-primary/10 rounded-full" />
                      <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center flex-col">
                         <Activity className="text-primary h-12 w-12 animate-pulse mb-2" />
                         <span className="text-[10px] font-bold text-primary">SCANNING</span>
                      </div>
                   </div>
                   <div className="space-y-3 w-full text-center">
                      <div className="text-sm font-bold animate-pulse text-white">Extracting Features...</div>
                      <div className="text-[10px] text-slate-500 font-mono">Improved SSA | Iteration 42/100</div>
                      <div className="h-1 bg-white/5 rounded-full w-48 mx-auto mt-4 overflow-hidden">
                        <motion.div 
                          initial={{ x: "-100%" }}
                          animate={{ x: "100%" }}
                          transition={{ repeat: Infinity, duration: 1.5 }}
                          className="h-full bg-primary w-1/3"
                        />
                      </div>
                   </div>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="tech-card p-8 space-y-8 bg-linear-to-br from-slate-900 to-black border-primary/20"
                >
                   <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-lg">
                        <span className="text-[10px] font-bold text-slate-400">ID: #SCAN-0012</span>
                      </div>
                      <button onClick={() => setResult(null)} className="text-xs text-slate-500 hover:text-white underline">RESET</button>
                   </div>

                   <div className="text-center">
                      <div className={`text-5xl font-display font-bold mb-2 ${getRiskColor(result.level)}`}>
                        {result.percentage}%
                      </div>
                      <div className="text-xs font-bold text-slate-500 tracking-[0.2em] mb-4 uppercase">Risk Probability</div>
                      <div className={`inline-flex items-center gap-2 px-6 py-2 rounded-full text-xs font-bold border ${result.level === "High" ? "bg-red-500/10 border-red-500/40 text-red-400" : result.level === "Medium" ? "bg-amber-500/10 border-amber-500/40 text-amber-400" : "bg-primary/10 border-primary/40 text-primary"}`}>
                        <ShieldCheck size={14} /> {result.level.toUpperCase()} RISK DETECTED
                      </div>
                   </div>

                   <div className="space-y-6 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2 mb-4">
                        <BarChart3 className="text-slate-500" size={16} />
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Feature Contribution</span>
                      </div>
                      
                      <div className="h-[150px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={result.contributions}>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '10px' }} />
                            <Tooltip contentStyle={{ backgroundColor: '#0a0f1e', border: 'none', borderRadius: '8px' }} />
                            <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={25}>
                              {result.contributions.map((entry, index) => (
                                <Cell key={index} fill={index === 0 ? "var(--color-primary)" : "rgba(255,255,255,0.1)"} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed text-center">
                        <span className="font-bold text-white uppercase">Conclusion:</span> {result.level === "High" ? "Critical indicators detected. Consult cardiology immediately." : "Risk markers are within controllable limits."}
                      </p>
                   </div>
                </motion.div>
              )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Prediction;
