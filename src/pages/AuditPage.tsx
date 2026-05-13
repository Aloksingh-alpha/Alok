import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, Shield, Zap, Target, BarChart3, 
  ArrowRight, CheckCircle2, Globe, Cpu, Sparkles,
  AlertCircle, Gauge, Layout
} from "lucide-react";
import { GlassCard } from "../components/shared/SharedComponents";
import { cn } from "../lib/utils";

export default function AuditPage() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    setIsAnalyzing(true);
    // Simulate complex AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  return (
    <div className="pt-32 pb-40 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Background Decorative Rings */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl aspect-square bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="text-center mb-24 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-[10px] font-bold uppercase tracking-[0.2em] mb-10 border border-white/10 text-blue-400"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-Powered Diagnostics</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-medium tracking-tighter mb-8"
          >
            Free Digital <br />
            <span className="text-blue-400 italic font-normal">Neural Audit.</span>
          </motion.h1>
          <p className="text-white/40 text-xl max-w-2xl mx-auto mb-16">
            Input your URL and let our neural network deconstruct your digital footprint across performance, SEO, and conversion vectors.
          </p>

          {/* Audit Search Bar */}
          {!showResults && (
            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onSubmit={handleAudit}
              className="max-w-3xl mx-auto relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-[32px] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
              <div className="relative flex flex-col md:flex-row gap-4 p-2 glass rounded-[32px] border-white/10">
                <div className="flex-1 flex items-center gap-4 px-6">
                  <Globe className="w-6 h-6 text-blue-400" />
                  <input 
                    type="url"
                    placeholder="Enter web domain (e.g., https://yourbrand.com)"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full bg-transparent text-white focus:outline-none placeholder:text-white/20 text-lg"
                    required
                  />
                </div>
                <button 
                  disabled={isAnalyzing}
                  className="btn-primary !px-10 !py-4 rounded-[24px] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <>Running Diagnostics <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /></>
                  ) : (
                    <>Analyze Ecosystem <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </div>

        {/* Results Section */}
        <AnimatePresence>
          {showResults && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Score Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <ScoreCard label="Performance" score={94} icon={Gauge} color="text-blue-400" />
                <ScoreCard label="SEO Health" score={88} icon={Target} color="text-purple-400" />
                <ScoreCard label="UI/UX Sync" score={91} icon={Layout} color="text-emerald-400" />
                <ScoreCard label="Neural Load" score={99} icon={Cpu} color="text-orange-400" />
              </div>

              {/* Detailed Analysis */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                 <GlassCard className="!p-10 border-white/10">
                    <h3 className="text-xl font-display font-medium mb-8 flex items-center gap-3 uppercase">
                       <Shield className="w-6 h-6 text-blue-400" />
                       Critical Insights
                    </h3>
                    <div className="space-y-6">
                       <InsightItem 
                         type="positive" 
                         title="Edge Runtime Enabled" 
                         desc="Global latency is minimized through distributed edge handlers." 
                       />
                       <InsightItem 
                         type="warning" 
                         title="Large LCP Detected" 
                         desc="Hero image hero_bg.webp is delaying visual completion by 0.8s." 
                       />
                       <InsightItem 
                         type="positive" 
                         title="Semantic Structure" 
                         desc="HTML5 landmarks are properly defined for AI search crawlers." 
                       />
                    </div>
                 </GlassCard>

                 <GlassCard className="!p-10 border-white/10 bg-blue-600/5">
                    <h3 className="text-xl font-display font-medium mb-8 flex items-center gap-3 uppercase">
                       <BarChart3 className="w-6 h-6 text-purple-400" />
                       Competitive Delta
                    </h3>
                    <div className="space-y-8">
                       <p className="text-sm text-white/40 leading-relaxed font-mono">
                         Your ecosystem is outperforming 78% of competitors in the <span className="text-white">Digital Technology</span> vertical.
                       </p>
                       <div className="space-y-4">
                         {["Visibility", "Velocity", "Conversion"].map(stat => (
                           <div key={stat} className="space-y-2">
                             <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                               <span>{stat}</span>
                               <span className="text-blue-400">+22.4%</span>
                             </div>
                             <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                               <div className="h-full bg-blue-500 w-[78%]" />
                             </div>
                           </div>
                         ))}
                       </div>
                    </div>
                 </GlassCard>
              </div>

              {/* Lead Capture / CTA */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pt-20 text-center"
              >
                <div className="inline-block p-12 glass rounded-[40px] border-white/10 max-w-4xl w-full relative overflow-hidden">
                   <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/10 blur-[100px] pointer-events-none" />
                   <h2 className="text-3xl md:text-5xl font-display font-medium mb-8 uppercase tracking-widest">Unlock your <span className="text-blue-400">Roadmap.</span></h2>
                   <p className="text-white/40 max-w-xl mx-auto mb-10">We've generated a 20-page technical roadmap for {url}. Schedule a sync to initialize the evolution cycle.</p>
                   <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                     <button className="btn-primary !px-12 !py-4 font-bold uppercase text-xs tracking-widest">Schedule Strategy Session</button>
                     <button 
                       onClick={() => setShowResults(false)}
                       className="px-8 py-4 rounded-full border border-white/10 text-white/40 text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
                     >
                        New Audit
                     </button>
                   </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ScoreCard({ label, score, icon: Icon, color }: { label: string, score: number, icon: any, color: string }) {
  return (
    <GlassCard className="!p-8 text-center space-y-4 border-white/10 hover:border-blue-500/30 transition-all">
       <div className={cn("inline-flex p-3 rounded-xl bg-white/5", color)}>
          <Icon className="w-6 h-6" />
       </div>
       <div className="text-4xl font-display font-medium text-white">{score}</div>
       <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30">{label}</h4>
       <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className={cn("h-full", color.replace("text", "bg"))} 
          />
       </div>
    </GlassCard>
  );
}

function InsightItem({ title, desc, type }: { title: string, desc: string, type: 'positive' | 'warning' }) {
  return (
    <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group">
       {type === 'positive' ? (
         <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
       ) : (
         <AlertCircle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
       )}
       <div>
          <h5 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{title}</h5>
          <p className="text-xs text-white/30 leading-relaxed mt-1">{desc}</p>
       </div>
    </div>
  );
}
