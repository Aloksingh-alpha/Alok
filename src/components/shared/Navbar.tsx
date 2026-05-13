import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { NAV_ITEMS } from "../../constants";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`relative px-6 py-3 rounded-full transition-all duration-500 ${isScrolled ? 'glass-dark border border-white/10' : ''}`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-4 h-4 bg-white rounded-sm" />
              </div>
              <span>AETERNA</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <Link 
                  key={item.href} 
                  to={item.href} 
                  className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                >
                  {item.title}
                </Link>
              ))}
              <Link 
                to="/contact" 
                className="btn-primary !px-5 !py-2 text-sm flex items-center gap-1"
              >
                Let's Talk <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden p-2 text-white/80" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 z-40 bg-black/95 pt-28 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8">
              {NAV_ITEMS.map((item) => (
                <Link 
                  key={item.href} 
                  to={item.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-display font-medium text-white/60 hover:text-white transition-colors"
                >
                  {item.title}
                </Link>
              ))}
              <Link 
                to="/contact" 
                 onClick={() => setIsMobileMenuOpen(false)}
                className="text-4xl font-display font-medium text-blue-400"
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
