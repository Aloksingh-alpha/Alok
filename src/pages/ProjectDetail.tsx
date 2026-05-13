import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { 
  ArrowLeft, ArrowUpRight, CheckCircle, Globe, 
  Code, Target, Zap, Shield
} from "lucide-react";
import { PROJECTS } from "../constants";
import { GlassCard } from "../components/shared/SharedComponents";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === id);

  if (!project) return <Navigate to="/portfolio" />;

  return (
    <div className="pt-32 pb-40 px-6">
      <div className="max-w-7xl mx-auto">
        <Link 
          to="/portfolio" 
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 text-xs font-bold uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Artifacts
        </Link>

        {/* Hero Section */}
        <div className="relative aspect-[21/9] rounded-[60px] overflow-hidden mb-24 border border-white/10">
           <img 
             src={project.imageUrl} 
             alt={project.title} 
             className="w-full h-full object-cover grayscale-[0.5]"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
           
           <div className="absolute bottom-12 left-12 md:bottom-20 md:left-20 max-w-2xl">
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
             >
               <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-blue-400 mb-6">
                 <span>{project.category}</span>
                 <div className="w-1 h-1 rounded-full bg-white/20" />
                 <span className="text-white/60">{project.client}</span>
               </div>
               <h1 className="text-5xl md:text-8xl font-display font-medium tracking-tighter uppercase mb-8">
                 {project.title}
               </h1>
               <div className="flex flex-wrap gap-3">
                 {project.tags.map(tag => (
                   <div key={tag} className="px-5 py-2 glass rounded-xl text-[10px] font-bold uppercase tracking-widest border-white/5">
                     {tag}
                   </div>
                 ))}
               </div>
             </motion.div>
           </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-24">
             <section>
               <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-white/20 mb-10">01 / The Challenge</h2>
               <p className="text-2xl md:text-3xl text-white/80 leading-relaxed font-display">
                 {project.challenge}
               </p>
             </section>

             <section>
                <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-white/20 mb-10">02 / The Evolution</h2>
                <div className="text-white/40 text-xl leading-relaxed space-y-8">
                  <p>{project.solution}</p>
                  <p>
                    Integrating Aeterna's proprietary neural infrastructure allowed for a seamless 
                    transition between legacy data architectures and modern edge-computed decision nodes.
                  </p>
                </div>
             </section>

             <section>
                <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-white/20 mb-10">03 / Key Metrics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.metrics.map((metric) => (
                    <GlassCard 
                      key={metric} 
                      className="!p-8 group hover:border-blue-500/50 transition-all duration-500 border-white/5 bg-blue-600/[0.02]"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-600 transition-all duration-500">
                          <Zap className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <div className="text-3xl font-display font-medium text-white mb-1">{metric}</div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-white/20">Operational Delta</div>
                        </div>
                      </div>
                    </GlassCard>
                  ))}
                </div>
             </section>

             {/* Dynamic Layout Showcase (Placeholders) */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="aspect-square glass rounded-[40px] border-white/10 overflow-hidden">
                   <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700" />
                </div>
                <div className="aspect-square glass rounded-[40px] border-white/10 mt-12 overflow-hidden">
                   <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700" />
                </div>
             </div>
          </div>

          {/* Sidebar Area */}
          <div className="lg:col-span-4 space-y-12">
             <GlassCard className="!p-10 space-y-10">
                <div>
                   <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 mb-6">Status Quo</h4>
                   <div className="space-y-6">
                      {project.metrics.map(m => (
                        <div key={m} className="flex items-center gap-4">
                           <Zap className="w-6 h-6 text-blue-400" />
                           <span className="text-xl font-display text-white">{m}</span>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="pt-10 border-t border-white/5">
                   <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 mb-6">Core Vectors</h4>
                   <div className="space-y-4">
                      {["Full-Stack Sync", "AI Integration", "Edge Deployment"].map(v => (
                        <div key={v} className="flex items-center gap-3 text-sm text-white/40">
                           <CheckCircle className="w-4 h-4 text-white/20" />
                           {v}
                        </div>
                      ))}
                   </div>
                </div>

                <button className="btn-primary w-full !py-4 flex items-center justify-center gap-3 group">
                   Launch Project <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
             </GlassCard>

             <GlassCard className="!p-10 bg-white/5 border-white/10">
                <Target className="w-8 h-8 text-blue-400 mb-6" />
                <h4 className="text-xl font-display mb-4">Industrial Grade</h4>
                <p className="text-sm text-white/30 leading-relaxed">
                  This project utilized Aeterna's Level-4 Neural Node infrastructure, 
                  achieving ISO-certified reliability and sub-10ms logic synchronization.
                </p>
             </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
