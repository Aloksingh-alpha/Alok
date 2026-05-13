import { motion } from "motion/react";
import { Search, Lightbulb, PenTool, Code, Rocket, TrendingUp } from "lucide-react";

const steps = [
  { 
    title: "Discovery", 
    desc: "Neural mapping of your business goals and market landscape.",
    icon: Search 
  },
  { 
    title: "Strategy", 
    desc: "Architecting the evolution path and AI integration roadmap.",
    icon: Lightbulb 
  },
  { 
    title: "Design", 
    desc: "Crafting high-fidelity, cinematic visual interfaces.",
    icon: PenTool 
  },
  { 
    title: "Development", 
    desc: "Engineering industrial-grade systems and AI agents.",
    icon: Code 
  },
  { 
    title: "Launch", 
    desc: "Deployment across the global edge network.",
    icon: Rocket 
  },
  { 
    title: "Scaling", 
    desc: "Autonomous growth and continuous intelligence updates.",
    icon: TrendingUp 
  },
];

export function ProcessSection() {
  return (
    <section className="py-24 px-6 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-medium mb-6">Our Evolution <span className="text-blue-400">Cycle</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto">A rigorous methodology designed for precision, speed, and long-term scalability.</p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 z-10 transition-all duration-500 group-hover:bg-blue-600 group-hover:border-blue-400 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                  <step.icon className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-display font-medium text-white">{step.title}</h3>
                  <p className="text-xs text-white/40 leading-relaxed px-4">{step.desc}</p>
                </div>
                {/* Mobile Connectors */}
                <div className="lg:hidden w-px h-12 bg-white/10 my-4 last:hidden" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
