import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Grid2X2, Cpu, Layout, Zap, Search, PenTool } from "lucide-react";
import { PROJECTS } from "../constants";
import { cn } from "../lib/utils";

const ALL_CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map(p => p.category)))];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-8xl font-display font-medium tracking-tighter"
            >
              Selected <br />
              <span className="text-blue-400 italic font-normal">Artifacts.</span>
            </motion.h1>
          </div>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-white/40 max-w-sm text-lg text-right hidden md:block"
          >
            A collection of high-stakes deployments where cinematic design met industrial-grade neural logic.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-16">
          {ALL_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                activeCategory === cat 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" 
                  : "bg-white/5 text-white/40 border border-white/10 hover:bg-white/10"
              )}
            >
              {cat.replace("-", " ")}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group cursor-pointer"
              >
                <Link to={`/portfolio/${project.id}`}>
                  <div className="aspect-[16/10] overflow-hidden rounded-[40px] border border-white/10 mb-8 relative">
                     <img 
                       src={project.imageUrl} 
                       alt={project.title}
                       className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-[1.02] group-hover:scale-110" 
                     />
                     <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
                     
                     <div className="absolute top-8 left-8 flex gap-2">
                       {project.tags.slice(0, 2).map(tag => (
                         <div key={tag} className="px-4 py-1.5 glass rounded-full text-[10px] font-bold uppercase tracking-widest">
                           {tag}
                         </div>
                       ))}
                     </div>
                     
                     <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 transition-transform">
                       <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black">
                         <ArrowUpRight className="w-8 h-8" />
                       </div>
                     </div>
                  </div>
                  
                  <div className="space-y-2 px-4">
                    <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-400">
                      <span>{project.category.replace("-", " ")}</span>
                      <div className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="text-white/40">{project.year}</span>
                    </div>
                    <h3 className="text-3xl font-display font-medium group-hover:text-blue-400 transition-colors uppercase leading-none">
                      {project.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Global Stats Section */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-4 gap-12 py-24 border-y border-white/5">
           {[
             { label: "Deployment Velocity", val: "2.4 Weeks" },
             { label: "Average ROI Lift", val: "310%" },
             { label: "Uptime Resilience", val: "99.99%" },
             { label: "AI Decision Sync", val: "<10ms" }
           ].map(stat => (
             <div key={stat.label} className="text-center md:text-left">
               <div className="text-4xl font-display font-medium text-white mb-2">{stat.val}</div>
               <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">{stat.label}</div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
