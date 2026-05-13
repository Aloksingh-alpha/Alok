import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../constants";

export function PortfolioSection() {
  return (
    <section className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="text-4xl md:text-7xl font-display font-medium tracking-tighter">
              Ecosystems <br />
              <span className="text-blue-400 italic">Redefined.</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-sm text-lg text-right">
            Selected works showing our capability across diverse digital vectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-[32px] border border-white/10 mb-6 relative">
                 <img 
                   src={project.imageUrl} 
                   alt={project.title}
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-[1.02] group-hover:scale-110" 
                 />
                 <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
                 
                 <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 transition-transform">
                   <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black">
                     <ArrowUpRight className="w-6 h-6" />
                   </div>
                 </div>
              </div>
              <div className="space-y-1 px-2">
                <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400">
                  <span>{project.category}</span>
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="text-white/40">{project.year}</span>
                </div>
                <h3 className="text-2xl font-display font-medium group-hover:text-blue-400 transition-colors uppercase">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
