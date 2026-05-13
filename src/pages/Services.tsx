import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  Bot, Layout, Zap, Search, PenTool, Cpu, Image, 
  ArrowUpRight, CheckCircle, Sparkles 
} from "lucide-react";
import { GlassCard } from "../components/shared/SharedComponents";
import { SERVICES } from "../constants";

const ICON_MAP: Record<string, any> = {
  Bot: Bot,
  Layout: Layout,
  Zap: Zap,
  Search: Search,
  PenTool: PenTool,
  Cpu: Cpu,
  Image: Image
};

export default function Services() {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-32 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/5 blur-[150px] pointer-events-none rounded-full" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-[10px] font-bold uppercase tracking-[0.2em] mb-10 border border-white/10 text-blue-400"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Industrial-Grade Capabilities</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-medium tracking-tighter mb-8"
          >
            Premium Digital <br />
            <span className="text-blue-400 italic font-normal">Solutions.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 text-xl max-w-2xl mx-auto leading-relaxed"
          >
            We build AI-powered digital experiences that help brands grow faster, 
            automate smarter, and stand out in the cognitive era.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard className="!p-10 flex flex-col h-full group hover:border-blue-500/50 transition-all duration-500">
                  <div className="mb-8 w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-600 transition-all duration-500 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                    {Icon && <Icon className="w-7 h-7 text-blue-400 group-hover:text-white transition-colors" />}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl font-display font-medium mb-4 group-hover:text-blue-400 transition-colors uppercase">
                      {service.title}
                    </h3>
                    <p className="text-white/40 mb-8 leading-relaxed text-sm">
                      {service.description}
                    </p>
                    
                    <div className="space-y-4 mb-10">
                      {service.features.map(f => (
                        <div key={f} className="flex items-center gap-3 text-xs font-medium text-white/30 group-hover:text-white/60 transition-colors">
                          <CheckCircle className="w-4 h-4 text-blue-500/50" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/5">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-white/20 group-hover:text-white/40 transition-colors">
                      From {service.pricing.starter}
                    </div>
                    <Link 
                      to={`/services/${service.id}`}
                      className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white hover:text-blue-400 transition-all"
                    >
                      Analyze <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Closing CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-40 text-center glass rounded-[40px] p-12 md:p-24 border-white/10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] pointer-events-none" />
          <h2 className="text-4xl md:text-6xl font-display font-medium mb-8">Need a custom <span className="text-blue-400">Architect?</span></h2>
          <p className="text-white/40 text-lg mb-12 max-w-xl mx-auto">If your vision doesn't fit into our standard categories, we'll design a bespoke neural infrastructure for you.</p>
          <button className="btn-primary !px-12 !py-4 font-bold uppercase text-xs tracking-widest">Request Bespoke Protocol</button>
        </motion.div>
      </div>
    </div>
  );
}
