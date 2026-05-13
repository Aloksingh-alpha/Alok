import { motion } from "motion/react";
import { ArrowRight, Sparkles, Bot } from "lucide-react";
import { BackgroundEffects } from "../shared/SharedComponents";

export function FinalCTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto rounded-[60px] glass p-12 md:p-24 relative overflow-hidden text-center border-white/20">
        {/* Glowing Background inside CTA */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/20 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-400 mb-10 border border-blue-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" /> Ready for the Singularity?
          </motion.div>
          
          <h2 className="text-4xl md:text-7xl font-display font-medium mb-8 leading-[1.1]">
            Ready to Build the <br />
            <span className="italic text-blue-400">Future Experience?</span>
          </h2>
          
          <p className="text-white/50 text-xl mb-12 max-w-2xl mx-auto">
            Book a free strategy session with our AI Consultant or talk to a human strategist 
            to start your journey towards digital autonomy.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="btn-primary w-full sm:w-auto !py-4 !px-12 text-lg font-medium flex items-center justify-center gap-2">
              Book Evolution Call <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-12 py-4 rounded-full glass-dark hover:bg-white/10 transition-all font-medium border border-white/10 flex items-center justify-center gap-2 group">
              <Bot className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" /> Talk to Nexus
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
