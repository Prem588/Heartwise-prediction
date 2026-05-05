import { motion } from "framer-motion";
import { Activity, ShieldCheck, Cpu, Database, ChevronRight, HeartPulse } from "lucide-react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8"
          >
            <HeartPulse className="h-4 w-4 animate-pulse" />
            <span>AI-Powered Healthcare Analytics</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-8"
          >
            Predicting Ischemic <br />
            <span className="text-gradient">Heart Disease</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 mb-12"
          >
            Leveraging an Improved Squirrel Search Feature Selection Algorithm to enhance 
            prediction accuracy and early detection of cardiovascular risks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/predict"
              className="px-8 py-4 bg-primary text-white rounded-2xl font-semibold shadow-lg shadow-primary/25 hover:scale-105 transition-transform flex items-center gap-2"
            >
              Start Prediction <ChevronRight size={18} />
            </Link>
            <Link
              to="/dashboard"
              className="px-8 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              View Dashboard
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          <motion.div variants={item} className="glass-card p-8 rounded-3xl">
            <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
              <Cpu className="text-primary h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Optimized SSA</h3>
            <p className="text-slate-600 dark:text-slate-400">
              An improved version of the Squirrel Search Algorithm specifically tuned for high-dimensional medical feature selection.
            </p>
          </motion.div>

          <motion.div variants={item} className="glass-card p-8 rounded-3xl">
            <div className="bg-secondary/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheck className="text-secondary h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">92.7% Accuracy</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Our refined feature selection method significantly reduces noise, achieving superior prediction scores over standard models.
            </p>
          </motion.div>

          <motion.div variants={item} className="glass-card p-8 rounded-3xl">
            <div className="bg-accent/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
              <Database className="text-accent h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Curated Dataset</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Integrated with the Cleveland Heart Disease dataset, providing a robust foundation for patient risk assessment.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[40px] p-8 md:p-16 overflow-hidden relative">
          <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px] -z-10" />
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Revolutionizing Cardiac <br />
                <span className="text-primary">Risk Assessment</span>
              </h2>
              <div className="space-y-4 text-slate-600 dark:text-slate-400">
                <p>
                  Ischemic Heart Disease remains a leading cause of mortality worldwide. Early detection is crucial for effective intervention and treatment planning.
                </p>
                <p>
                  Our research focuses on the <strong>Squirrel Search Algorithm (SSA)</strong>, a nature-inspired metaheuristic that mimics the foraging behavior of flying squirrels. By improving this algorithm, we've created a more efficient way to select the most significant clinical features.
                </p>
                <p>
                  This reduction in feature space not only speeds up the prediction process but also improves the model's ability to generalize to new patient records.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-slate-900 rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
                 <div className="absolute inset-0 flex items-center justify-center">
                    <Activity className="text-primary h-32 w-32 animate-pulse-slow opacity-20" />
                    <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-transparent" />
                 </div>
                 <div className="absolute bottom-8 left-8 p-4 glass rounded-2xl border border-white/20">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-sm font-medium">SSA Processing Real-time</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
