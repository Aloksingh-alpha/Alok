import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { 
  Bot, Layout, Zap, Search, PenTool, Cpu, Image, 
  ArrowLeft, CheckCircle, ArrowRight, ShieldCheck, 
  ZapIcon, Globe, Terminal
} from "lucide-react";
import { GlassCard } from "../components/shared/SharedComponents";
import { SERVICES } from "../constants";
import { cn } from "../lib/utils";

const ICON_MAP: Record<string, any> = {
  Bot: Bot,
  Layout: Layout,
  Zap: Zap,
  Search: Search,
  PenTool: PenTool,
  Cpu: Cpu,
  Image: Image
};

export default function ServiceDetail() {
  const { id } = useParams();
  const service = SERVICES.find(s => s.id === id);

  if (!service) return <Navigate to="/services" />;

  const Icon = ICON_MAP[service.icon];

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <Link 
          to="/services" 
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 text-xs font-bold uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Core Vectors
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-6">
              {service.category} Protocol
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-medium mb-8 leading-tight">
              {service.title} <br />
              <span className="text-blue-400 italic">Redefined.</span>
            </h1>
            <p className="text-white/60 text-xl leading-relaxed mb-10 max-w-xl">
              {service.description}
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              {service.technologies.map(tech => (
                <div key={tech} className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white/40">
                  {tech}
                </div>
              ))}
            </div>
            <button className="btn-primary !py-4 !px-10 text-sm font-bold uppercase tracking-[0.2em] shadow-blue-500/20">
              Initialize Project
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square glass rounded-[60px] border-white/20 relative overflow-hidden flex items-center justify-center"
          >
             <div className="absolute inset-0 bg-blue-600/5 blur-[80px]" />
             {Icon && <Icon className="w-48 h-48 text-blue-500/20 relative z-10" />}
             
             {/* Decorative Elements */}
             <div className="absolute top-12 left-12 p-8 glass rounded-3xl border-white/10">
                <ShieldCheck className="w-8 h-8 text-blue-400 mb-4" />
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Security Verified</div>
             </div>
             
             <div className="absolute bottom-12 right-12 p-8 glass rounded-3xl border-white/10">
                <ZapIcon className="w-8 h-8 text-purple-400 mb-4" />
                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">High Velocity</div>
             </div>
          </motion.div>
        </div>

        {/* Benefits/Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
           {service.features.map((f, i) => (
             <GlassCard key={f} delay={i * 0.1} className="!p-10 space-y-6">
                <Terminal className="w-8 h-8 text-blue-400/40" />
                <h3 className="text-xl font-display font-medium">{f}</h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  Industrial-grade technical implementation ensuring seamless operation and {f.toLowerCase()} mastery.
                </p>
             </GlassCard>
           ))}
        </div>

        {/* Pricing Tiers */}
        <div className="mb-40">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-medium uppercase tracking-widest mb-4">Investment Tiers</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingCard title="Starter" price={service.pricing.starter} features={service.features.slice(0, 2)} />
            <PricingCard title="Professional" price={service.pricing.professional} features={service.features} highlighted />
            <PricingCard title="Enterprise" price={service.pricing.enterprise} features={[...service.features, "Dedicated Engineer", "Unlimited Scaling"]} />
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mb-40">
           <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-medium uppercase tracking-widest mb-4">Common Intelligence</h2>
            <p className="text-white/40 uppercase tracking-widest text-[10px]">Frequently Asked Questions</p>
          </div>
          <div className="space-y-4">
            {service.faqs.map((faq, i) => (
              <GlassCard key={faq.q} delay={i * 0.05} className="!p-8 group cursor-pointer">
                <h4 className="text-lg font-medium text-white mb-2 group-hover:text-blue-400 transition-colors">{faq.q}</h4>
                <p className="text-white/40 text-sm leading-relaxed">{faq.a}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <GlassCard className="!p-20 text-center relative overflow-hidden bg-blue-600/5 border-blue-500/20">
           <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/10 blur-[100px]" />
           <h2 className="text-4xl md:text-6xl font-display font-medium mb-8">Ready to <span className="text-blue-400">Initialize?</span></h2>
           <p className="text-white/40 max-w-xl mx-auto mb-12">Start your evolution cycle today with our world-class team of architects and engineers.</p>
           <button className="btn-primary !px-16 !py-5 font-bold uppercase tracking-widest">Activate {service.title} Protocol</button>
        </GlassCard>
      </div>
    </div>
  );
}

function PricingCard({ title, price, features, highlighted = false }: { title: string, price: string, features: string[], highlighted?: boolean }) {
  return (
    <GlassCard className={cn(
      "text-center !p-12 flex flex-col h-full",
      highlighted ? "border-blue-500/40 bg-blue-600/5 scale-105 z-10" : "border-white/10"
    )}>
      <h3 className="text-lg font-bold uppercase tracking-widest text-white/40 mb-6">{title}</h3>
      <div className="text-4xl font-display font-medium mb-12">{price}</div>
      <div className="space-y-4 mb-12 flex-1 text-left">
        {features.map(f => (
          <div key={f} className="flex gap-3 text-sm text-white/50">
            <CheckCircle className="w-5 h-5 text-blue-400 shrink-0" />
            <span>{f}</span>
          </div>
        ))}
      </div>
      <button className={cn(
        "w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px]",
        highlighted ? "bg-blue-600 text-white shadow-xl shadow-blue-500/20" : "bg-white/5 text-white/40 border border-white/10 hover:bg-white/10"
      )}>
        Select Tier
      </button>
    </GlassCard>
  );
}
