import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, Terminal, Zap, FileText, Download, 
  Send, ShieldCheck, Sparkles, Cpu, Target,
  ArrowRight, CheckCircle2, DollarSign, Calendar
} from "lucide-react";
import { GlassCard } from "../components/shared/SharedComponents";
import { cn } from "../lib/utils";

export default function ProposalGenerator() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessType: "",
    goals: "",
    services: [] as string[],
    budget: "",
    timeline: ""
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposal, setProposal] = useState<any>(null);

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const generateProposal = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setProposal({
        id: "PRP-" + Math.random().toString(36).substr(2, 6).toUpperCase(),
        estimate: formData.budget === "Enterprise" ? "$25,000+" : "$8,500 - $12,000",
        roadmap: [
          { phase: "Initialize", time: "Week 1", tasks: ["Core Architecture", "Brand Logic Sync"] },
          { phase: "Neural Training", time: "Week 2-3", tasks: ["AI Model Calibration", "Data Mapping"] },
          { phase: "Edge Deployment", time: "Week 4", tasks: ["Global Stress Test", "Launch Signal"] }
        ],
        roi: "340% Projected Lift"
      });
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="pt-32 pb-40 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/5 blur-[150px] pointer-events-none rounded-full" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-[10px] font-bold uppercase tracking-[0.2em] mb-10 border border-white/10 text-blue-400"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Industrial-Grade Proposal Engine</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-medium tracking-tighter mb-8"
          >
            Aeterna <br />
            <span className="text-blue-400 italic font-normal">Genesis Engine.</span>
          </motion.h1>
          <p className="text-white/40 text-xl max-w-2xl mx-auto">
            Answer a few parameters and let our neural network architect your future growth strategy in seconds.
          </p>
        </div>

        {!proposal ? (
          <div className="max-w-3xl mx-auto">
            <GlassCard className="!p-12 border-white/10 relative overflow-hidden">
               <div className="flex items-center justify-between mb-12">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Step 0{step} / 03</span>
                  <div className="flex gap-2">
                    {[1, 2, 3].map(s => (
                      <div key={s} className={cn("w-10 h-1 rounded-full transition-all duration-500", step >= s ? "bg-blue-600" : "bg-white/5")} />
                    ))}
                  </div>
               </div>

               <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-10"
                    >
                      <h2 className="text-3xl font-display uppercase tracking-widest leading-none">Core <span className="text-blue-400 italic">Identity.</span></h2>
                      <div className="space-y-6">
                         <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Business Vector</label>
                            <input 
                              type="text" 
                              placeholder="e.g. Fintech, SaaS, Luxury Retail"
                              value={formData.businessType}
                              onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-xl focus:outline-none focus:border-blue-500/50 transition-all font-display"
                            />
                         </div>
                         <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Primary Objective</label>
                            <textarea 
                              placeholder="Describe your vision..."
                              rows={4}
                              value={formData.goals}
                              onChange={(e) => setFormData({...formData, goals: e.target.value})}
                              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-lg focus:outline-none focus:border-blue-500/50 transition-all"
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
                      className="space-y-10"
                    >
                      <h2 className="text-3xl font-display uppercase tracking-widest leading-none">Service <span className="text-blue-400 italic">Nodes.</span></h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         {["AI Agent Ecosystem", "High-Velocity Web", "Design Systems", "Market Domination", "Process Automation"].map(service => (
                           <button
                             key={service}
                             onClick={() => handleServiceToggle(service)}
                             className={cn(
                               "p-6 text-left rounded-2xl border transition-all duration-300",
                               formData.services.includes(service)
                                 ? "bg-blue-600/10 border-blue-500 text-blue-400"
                                 : "bg-white/5 border-white/10 text-white/40 hover:border-white/20"
                             )}
                           >
                             <div className="text-xs font-bold uppercase tracking-widest mb-2">{service}</div>
                             <div className="text-[10px] opacity-40 font-mono">Industrial Implementation</div>
                           </button>
                         ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-10"
                    >
                      <h2 className="text-3xl font-display uppercase tracking-widest leading-none">Scale <span className="text-blue-400 italic">& Velocity.</span></h2>
                      <div className="space-y-8">
                         <div className="space-y-4">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 ml-2">Investment Bracket</label>
                            <div className="flex flex-wrap gap-3">
                               {["Starter (<$5k)", "Professional ($5k-20k)", "Enterprise (20k+)"].map(b => (
                                 <button 
                                   key={b}
                                   onClick={() => setFormData({...formData, budget: b})}
                                   className={cn(
                                     "px-6 py-3 rounded-xl border text-xs font-bold uppercase tracking-widest transition-all",
                                     formData.budget === b ? "bg-blue-600 border-blue-500 text-white" : "bg-white/5 border-white/10 text-white/40"
                                   )}
                                 >{b}</button>
                               ))}
                            </div>
                         </div>
                      </div>
                    </motion.div>
                  )}
               </AnimatePresence>

               <div className="mt-16 flex items-center justify-between">
                  {step > 1 ? (
                    <button onClick={() => setStep(step - 1)} className="text-xs font-bold uppercase tracking-widest text-white/20 hover:text-white transition-colors">Previous</button>
                  ) : <div />}
                  
                  {step < 3 ? (
                    <button 
                      onClick={() => setStep(step + 1)} 
                      disabled={step === 1 && !formData.businessType}
                      className="btn-primary !py-4 !px-10 text-xs font-bold uppercase tracking-widest flex items-center gap-3 disabled:opacity-50"
                    >
                      Next Protocol <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button 
                      onClick={generateProposal}
                      disabled={isGenerating}
                      className="btn-primary !py-4 !px-12 text-xs font-bold uppercase tracking-widest flex items-center gap-3 disabled:opacity-50"
                    >
                      {isGenerating ? (
                        <>Initializing Genesis Engine <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /></>
                      ) : (
                        <>Generate Artifact <Sparkles className="w-4 h-4" /></>
                      )}
                    </button>
                  )}
               </div>
            </GlassCard>
            
            <div className="mt-8 flex items-center justify-center gap-12 text-white/20">
               <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4" /> Secure Pipeline
               </div>
               <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                  <Target className="w-4 h-4" /> AI Calibrated
               </div>
               <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                  <Cpu className="w-4 h-4" /> Edge Powered
               </div>
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-12"
          >
            {/* Generated Proposal UI */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">
               {/* Left Column - Roadmap */}
               <div className="space-y-8">
                  <header className="flex items-center justify-between mb-12">
                     <div className="space-y-1">
                        <h2 className="text-3xl font-display font-medium text-white mb-2 uppercase">Evolution <span className="text-blue-400">Roadmap.</span></h2>
                        <p className="text-xs font-bold uppercase tracking-widest text-white/30 truncate">Identifier: {proposal.id} // {formData.businessType}</p>
                     </div>
                     <button className="p-4 glass rounded-2xl hover:text-blue-400 transition-colors border-white/10">
                        <Download className="w-5 h-5" />
                     </button>
                  </header>

                  <div className="grid grid-cols-1 gap-6">
                     {proposal.roadmap.map((phase: any, i: number) => (
                       <GlassCard key={i} delay={i * 0.1} className="!p-8 border-white/10 group hover:border-blue-500/30 transition-all">
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                             <div className="space-y-4 flex-1">
                                <div className="flex items-center gap-4">
                                   <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-400 text-xs font-bold font-mono">0{i+1}</div>
                                   <div>
                                      <h3 className="text-xl font-display uppercase tracking-widest">{phase.phase}</h3>
                                      <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">{phase.time}</p>
                                   </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                                   {phase.tasks.map((task: string) => (
                                     <div key={task} className="flex items-center gap-3 text-sm text-white/50 group-hover:text-white/80 transition-colors">
                                        <CheckCircle2 className="w-4 h-4 text-blue-400" />
                                        {task}
                                     </div>
                                   ))}
                                </div>
                             </div>
                             <div className="h-full w-px bg-white/5 hidden md:block" />
                             <div className="flex flex-col justify-center">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-white/20 mb-2">Priority</span>
                                <span className="px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase text-center italic">High Level</span>
                             </div>
                          </div>
                       </GlassCard>
                     ))}
                  </div>
               </div>

               {/* Right Column - Financials */}
               <aside className="space-y-6">
                  <GlassCard className="!p-10 border-white/10 bg-gradient-to-br from-blue-600/5 to-transparent">
                     <DollarSign className="w-10 h-10 text-blue-400 mb-8" />
                     <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-white/30 mb-4">Investment Summary</h3>
                     <div className="text-4xl font-display font-medium text-white mb-6 leading-none">
                        {proposal.estimate}
                     </div>
                     <p className="text-sm text-white/40 leading-relaxed font-mono mb-10">
                        Calibrated based on industrial standards and neural velocity requirements for {formData.businessType}.
                     </p>
                     
                     <div className="space-y-4 pt-10 border-t border-white/5">
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                           <span className="text-white/20">Projected Efficiency</span>
                           <span className="text-emerald-400">+84%</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                           <span className="text-white/20">Market Penetration</span>
                           <span className="text-blue-400">+22.4%</span>
                        </div>
                     </div>
                  </GlassCard>

                  <GlassCard className="!p-10 border-white/10 bg-white/5">
                     <Bot className="w-8 h-8 text-purple-400 mb-6" />
                     <h3 className="text-xl font-display mb-4 uppercase tracking-widest">Initialization</h3>
                     <p className="text-sm text-white/30 mb-8 leading-relaxed">Schedule a neural mapping session to finalize the artifact and begin deployment cycle.</p>
                     <button className="btn-primary w-full !py-4 font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-3">
                        Claim Artifact <Send className="w-4 h-4" />
                     </button>
                  </GlassCard>

                  <button 
                    onClick={() => {setProposal(null); setStep(1);}}
                    className="w-full py-4 text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white transition-colors"
                  >
                     Reset Engine Parameters
                  </button>
               </aside>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
