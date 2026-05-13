import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/shared/Navbar";
import { Hero } from "./components/home/Hero";
import { ServicesSection } from "./components/home/ServicesSection";
import { PortfolioSection } from "./components/home/PortfolioSection";
import { AboutSection } from "./components/home/AboutSection";
import { ProcessSection } from "./components/home/ProcessSection";
import { TestimonialsSection } from "./components/home/TestimonialsSection";
import { PricingSection } from "./components/home/PricingSection";
import { FinalCTA } from "./components/home/FinalCTA";
import { BackgroundEffects } from "./components/shared/SharedComponents";
import { ChatBot } from "./components/ai/ChatBot";
import ClientPortal from "./pages/ClientPortal";
import AuditPage from "./pages/AuditPage";
import ProposalGenerator from "./pages/ProposalGenerator";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Portfolio from "./pages/Portfolio";
import ProjectDetail from "./pages/ProjectDetail";

function HomePage() {
  return (
    <main className="relative">
      <Hero />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <FinalCTA />

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2 space-y-8">
              <div className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm" />
                </div>
                <span>AETERNA</span>
              </div>
              <p className="text-white/40 max-w-sm leading-relaxed">
                Building cinematic AI-powered digital experiences for future-focused brands. 
                Our neural infrastructure ensures your business evolves while you sleep.
              </p>
            </div>
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/20">Protocol</h4>
              <div className="flex flex-col gap-4 text-sm text-white/50">
                <a href="#" className="hover:text-blue-400 transition-colors">Evolution Roadmap</a>
                <a href="#" className="hover:text-blue-400 transition-colors">AI Safety Log</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Quantum Security</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Privacy Shield</a>
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/20">Connect</h4>
              <div className="flex flex-col gap-4 text-sm text-white/50">
                <a href="#" className="hover:text-blue-400 transition-colors">Twitter (X)</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Digital HQ</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Clutch Review</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Neural Link</a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-12 border-t border-white/5 text-white/20">
            <p className="text-xs tracking-widest uppercase">© 2026 AETERNA DIGITAL. THE FUTURE IS AUTONOMOUS.</p>
            <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.3em]">
              <span>System: Active</span>
              <span>Uptime: 99.9%</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}


export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30 selection:text-blue-200">
        <BackgroundEffects />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<div className="pt-32 px-6 text-center">Services Page Coming Soon</div>} />
          <Route path="/portfolio" element={<div className="pt-32 px-6 text-center">Portfolio Coming Soon</div>} />
          <Route path="/dashboard" element={<ClientPortal />} />
          <Route path="/free-audit" element={<AuditPage />} />
          <Route path="/proposal" element={<ProposalGenerator />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:id" element={<ProjectDetail />} />
        </Routes>
        <ChatBot />
      </div>
    </Router>
  );
}
