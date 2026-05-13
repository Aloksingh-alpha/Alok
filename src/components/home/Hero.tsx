import { motion } from "motion/react";
import { ArrowRight, Sparkles, Binary } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden min-h-screen flex flex-col items-center justify-center">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-[10px] font-bold uppercase tracking-[0.2em] mb-10 border border-white/10 text-blue-400"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Industrial-Grade AI Solutions</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-[120px] font-display font-medium tracking-tighter mb-10 leading-[0.85]"
        >
          Architecting <br />
          <span className="text-white italic text-blue-400">Digital Pulse.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-2xl text-white/40 mb-14 leading-relaxed"
        >
          Aeterna is a boutique agency blending high-fidelity design with neural logic. 
          We evolve brands into scalable autonomous business ecosystems.
        </motion.p>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="btn-primary flex items-center gap-2 text-lg font-medium !px-12 !py-4 shadow-blue-500/20 active:scale-95">
            Start Your Evolution <ArrowRight className="w-5 h-5" />
          </button>
          <button className="px-12 py-4 rounded-full glass-dark hover:bg-white/10 transition-all font-medium border border-white/10 text-lg flex items-center gap-2">
            Explore Works <Binary className="w-5 h-5 text-blue-400" />
          </button>
        </motion.div>

        {/* Hero Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 flex flex-wrap justify-center gap-12 border-t border-white/5 pt-12"
        >
           {[
             { label: "Successful Automations", val: "24M+" },
             { label: "Client ROI Target", val: "10X" },
             { label: "AI Response Velocity", val: "40ms" }
           ].map(stat => (
             <div key={stat.label} className="text-center">
               <div className="text-xl font-display font-medium text-white mb-1">{stat.val}</div>
               <div className="text-[10px] font-bold uppercase tracking-widest text-white/20">{stat.label}</div>
             </div>
           ))}
        </motion.div>
      </div>

      {/* Hero Asset Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/5 blur-[150px] pointer-events-none rounded-full" />
    </section>
  );
}

