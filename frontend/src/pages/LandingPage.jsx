import PublicNavbar from "../components/layout/PublicNavbar";
import HeroSection from "../components/landing/HeroSection";
import { StatsBar, PainSolution } from "../components/landing/Sections";
import { HowItWorks, FeatureGrid } from "../components/landing/Features";
import { PricingSection } from "../components/landing/Pricing";
import { PersonaSection, ShowcaseSection, FAQSection, ContactSection } from "../components/landing/MoreSections";
import { Brain } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="bg-background-primary min-h-screen">
      <PublicNavbar />
      <HeroSection />
      <StatsBar />
      <PainSolution />
      <HowItWorks />
      <ShowcaseSection />
      <FeatureGrid />
      <PersonaSection />
      <PricingSection />
      <ContactSection />
      <FAQSection />
      
      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background-primary via-[#1A1A3E] to-background-primary opacity-50 -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-accent-purple/10 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold mb-6 leading-tight">
            Stop Taking Notes. <span className="gradient-text">Start Taking Action.</span>
          </h2>
          <p className="text-lg text-text-secondary mb-10 max-w-2xl mx-auto">
            Join teams automating their post-meeting workflow with AI. Get your first intelligence report in seconds.
          </p>
          <Link to="/register" className="btn-primary px-10 py-4 text-lg inline-flex items-center justify-center">
            Analyse Your First Meeting Free →
          </Link>
          <p className="mt-6 text-xs text-text-muted">
            No credit card · Free tier · Setup in 2 minutes
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background-secondary border-t border-border-subtle pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Brain className="w-6 h-6 text-accent-purple" />
              <span className="text-xl font-heading font-bold">Meet IQ</span>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              AI-powered meeting intelligence for teams. Transform discussions into high-fidelity actionable data.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Roadmap</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">GDPR</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-border-subtle flex flex-col md:row items-center justify-between gap-4 text-[11px] text-text-muted uppercase tracking-widest">
          <span>© 2026 Meet IQ. All rights reserved.</span>
          <span>Built with React + Django + Gemini 2.0 Flash</span>
        </div>
      </footer>
    </div>
  );
}
