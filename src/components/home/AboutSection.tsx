import { motion } from "motion/react";
import { GlassCard } from "../shared/SharedComponents";
import { TrendingUp, Users, Target, Award } from "lucide-react";

const stats = [
  { label: "AI Efficiency", value: "94%", icon: TrendingUp },
  { label: "Global Clients", value: "200+", icon: Users },
  { label: "Projects Delivered", value: "450+", icon: Target },
  { label: "Design Awards", value: "12", icon: Award },
];

export function AboutSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-medium mb-8">
              We are the <br />
              <span className="text-blue-400">Architects of Evolution.</span>
            </h2>
            <div className="space-y-6 text-white/60 text-lg leading-relaxed">
              <p>
                Aeterna was founded on the belief that digital experiences should be 
                more than just static pixels. They should be living ecosystems 
                capable of autonomous growth.
              </p>
              <p>
                Our team of engineers, designers, and AI strategists blend 
                cinematic aesthetics with enterprise-grade logic to build 
                the infrastructure of tomorrow.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              {stats.map((stat, i) => (
                <div key={stat.label} className="space-y-2">
                  <div className="text-3xl font-display font-medium text-white">{stat.value}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-blue-400/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="aspect-square rounded-[32px] overflow-hidden border border-white/10"
            >
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover grayscale" />
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="aspect-square rounded-[32px] overflow-hidden border border-white/10 mt-8"
            >
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2672&auto=format&fit=crop" className="w-full h-full object-cover grayscale" />
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="aspect-square rounded-[32px] overflow-hidden border border-white/10 -mt-8"
            >
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover grayscale" />
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="aspect-square rounded-[32px] overflow-hidden border border-white/10"
            >
              <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover grayscale" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
