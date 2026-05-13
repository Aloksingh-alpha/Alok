import { motion } from "motion/react";
import { GlassCard } from "../shared/SharedComponents";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "CEO, Nebula Systems",
    content: "Aeterna transformed our manual operations into a self-healing AI ecosystem. The efficiency gains were immediate and profound.",
    avatar: "https://i.pravatar.cc/150?u=alex"
  },
  {
    name: "Sarah Chen",
    role: "Director of Innovation, Astra Corp",
    content: "The design quality is unmatched. They don't just follow trends; they set them. Aeterna is our go-to partner for all high-stakes projects.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "Marcus Thorne",
    role: "Founder, Zenith Studio",
    content: "Their AI agents have replaced our entire level-1 support team. The ROI was achieved in less than 3 months. Truly futuristic.",
    avatar: "https://i.pravatar.cc/150?u=marcus"
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-display font-medium mb-6">Voice of the <span className="text-blue-400">Future.</span></h2>
          <p className="text-white/50 max-w-2xl mx-auto">Stories of adaptation and growth from brands that evolved with Aeterna.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <GlassCard key={t.name} delay={i * 0.1} className="relative !p-10">
              <Quote className="absolute top-6 right-8 w-12 h-12 text-blue-500/10" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-blue-400 text-blue-400" />)}
              </div>
              <p className="text-lg text-white/80 italic mb-8 leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
                  <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-display font-medium">{t.name}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">{t.role}</div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
