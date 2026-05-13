import { motion } from "motion/react";
import { CheckCircle, Zap } from "lucide-react";
import { GlassCard } from "../shared/SharedComponents";
import { cn } from "../../lib/utils";

const plans = [
  {
    name: "Evolution",
    price: "$4,999",
    desc: "Perfect for high-growth startups entering the digital landscape.",
    features: ["Custom Next-Gen Website", "Single AI Agent Engine", "Basic Design System", "Cloud-Edge Deployment"],
    highlight: false
  },
  {
    name: "Ascension",
    price: "$12,999",
    desc: "Complete business automation for established digital entities.",
    features: ["Full Agency Suite Access", "Multi-Agent Neural Ecosystem", "Advanced Motion Design", "Priority Evolution Support", "Bi-weekly AI Audit"],
    highlight: true
  },
  {
    name: "Singularity",
    price: "$24,999+",
    desc: "Custom industrial-grade architecture for global enterprises.",
    features: ["Custom AI Model Training", "Enterprise Global Resilience", "Dedicated Evolution Team", "Unlimited Scaling Power", "Private Infrastructure"],
    highlight: false
  }
];

export function PricingSection() {
  return (
    <section className="py-24 px-6 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-medium mb-6">Strategic <span className="text-blue-400">Tiers</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto">Investment models designed to fuel your digital evolution at every scale.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
          {plans.map((plan, i) => (
            <GlassCard 
              key={plan.name} 
              delay={i * 0.1}
              className={cn(
                "relative !p-12 text-center flex flex-col items-center group overflow-hidden",
                plan.highlight ? "border-blue-500/30 bg-blue-600/5" : ""
              )}
            >
              {plan.highlight && (
                <div className="absolute top-8 right-[-35px] rotate-45 bg-blue-600 text-[10px] font-bold uppercase tracking-[0.2em] py-1 px-12 text-white shadow-lg">
                  Recommended
                </div>
              )}
              
              <h3 className="text-xl font-display font-medium text-white/60 mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-display font-medium">{plan.price}</span>
              </div>
              <p className="text-white/40 text-sm mb-10 leading-relaxed max-w-[200px]">{plan.desc}</p>
              
              <div className="space-y-4 mb-12 w-full text-left">
                {plan.features.map(f => (
                  <div key={f} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-white/50">{f}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-[11px] transition-all duration-300",
                plan.highlight ? "bg-blue-600 text-white shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:scale-[1.02]" : "bg-white/5 text-white/60 border border-white/10 hover:bg-white/10"
              )}>
                Start Evolution Cycle
              </button>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
