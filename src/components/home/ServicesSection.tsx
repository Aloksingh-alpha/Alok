import { motion } from "motion/react";
import { Bot, Layout, Zap, Search, PenTool, Cpu, Image, ArrowUpRight } from "lucide-react";
import { GlassCard } from "../shared/SharedComponents";
import { SERVICES } from "../../constants";

const ICON_MAP: Record<string, any> = {
  Bot: Bot,
  Layout: Layout,
  Zap: Zap,
  Search: Search,
  PenTool: PenTool,
  Cpu: Cpu,
  Image: Image
};

export function ServicesSection() {
  return (
    <section className="py-24 px-6 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-7xl font-display font-medium mb-6 tracking-tighter"
            >
              Architecting the <br />
              <span className="text-blue-400 italic">Evolution of Form.</span>
            </motion.h2>
            <p className="text-white/40 text-xl leading-relaxed">
              We engineer autonomous business ecosystems 
              that live, breathe, and evolve through neural logic.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex gap-4"
          >
            <div className="px-6 py-3 rounded-full border border-white/10 glass-dark text-xs font-bold tracking-widest text-blue-400">
              7 CORE VECTORS ACTIVE
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <GlassCard key={service.id} delay={i * 0.05} className="!p-10 flex flex-col h-full group">
                <div className="mb-8 w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-600 transition-all duration-500 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                  {Icon && <Icon className="w-7 h-7 text-blue-400 group-hover:text-white transition-colors" />}
                </div>
                <h3 className="text-2xl font-display font-medium mb-4 group-hover:text-blue-400 transition-colors uppercase">{service.title}</h3>
                <p className="text-white/40 mb-8 leading-relaxed text-sm h-12">
                  {service.description}
                </p>
                <div className="space-y-4 mb-10 mt-auto">
                  {service.features.map(f => (
                    <div key={f} className="flex items-center gap-3 text-xs font-medium text-white/30 group-hover:text-white/60 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                      {f}
                    </div>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 group-hover:text-blue-400 transition-all">
                  Initialize <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

