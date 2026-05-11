import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Brain, Menu, X } from "lucide-react";

export default function PublicNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-background-primary/90 backdrop-blur-2xl border-b border-border-subtle py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2 bg-accent-purple/10 rounded-xl group-hover:bg-accent-purple/20 transition-colors">
            <Brain className="w-6 h-6 text-accent-purple" />
          </div>
          <span className="text-xl font-heading font-bold tracking-tight">Meet IQ</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Features", "How It Works", "Pricing", "FAQ", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm font-medium text-text-secondary hover:text-white transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-purple transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/login" className="px-5 py-2 text-sm font-semibold text-text-secondary hover:text-white border border-border-default rounded-full transition-all">
            Sign In
          </Link>
          <Link to="/register" className="btn-primary">
            Start Free
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-background-primary z-40 flex flex-col p-8 md:hidden">
          <div className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-3">
              <Brain className="w-6 h-6 text-accent-purple" />
              <span className="text-xl font-heading font-bold">Meet IQ</span>
            </div>
            <button onClick={() => setMobileMenuOpen(false)}>
              <X className="w-8 h-8" />
            </button>
          </div>
          <div className="flex flex-col gap-6 text-2xl font-heading">
            {["Features", "How It Works", "Pricing", "FAQ", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} onClick={() => setMobileMenuOpen(false)} className="text-text-secondary hover:text-white">
                {item}
              </a>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-4">
            <Link to="/login" className="w-full text-center py-4 border border-border-default rounded-xl">Sign In</Link>
            <Link to="/register" className="btn-primary w-full text-center py-4">Start Free</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
