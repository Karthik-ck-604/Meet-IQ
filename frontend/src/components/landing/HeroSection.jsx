import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Zap, Scale } from "lucide-react";

const FloatingBadge = ({ icon: Icon, text, delay, className }) => (
  <motion.div
    initial={{ y: 0 }}
    animate={{ y: [-10, 0, -10] }}
    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay }}
    className={`absolute glass p-3 rounded-2xl flex items-center gap-3 shadow-glow-sm border border-border-accent/30 ${className}`}
  >
    <div className="p-1.5 bg-accent-purple/10 rounded-lg">
      <Icon className="w-4 h-4 text-accent-purple" />
    </div>
    <span className="text-sm font-medium whitespace-nowrap">{text}</span>
  </motion.div>
);

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-accent-purple/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none -z-10" 
           style={{ backgroundImage: `radial-gradient(var(--accent-purple) 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }} />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[2px] w-8 bg-accent-purple" />
            <span className="text-xs font-bold tracking-[0.2em] text-accent-purple uppercase">
              Enterprise AI Meeting Intelligence
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-heading font-extrabold leading-[1.1] mb-8">
            Transform Every Meeting Into <span className="gradient-text">Instant Action</span>
          </h1>
          
          <p className="text-lg text-text-secondary leading-relaxed mb-10 max-w-xl">
            Upload your meeting audio or transcript. Meet IQ's AI engine extracts summaries, assigns action items to owners, tracks deadlines, and surfaces key decisions — all in under 30 seconds.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-10">
            <Link to="/register" className="btn-primary flex items-center gap-2 group w-full sm:w-auto justify-center">
              Analyse Your Meeting
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#how-it-works" className="btn-ghost w-full sm:w-auto text-center">
              See How It Works
            </a>
          </div>
          
          <div className="flex items-center gap-6 text-xs text-text-muted">
            <span>No credit card</span>
            <span className="w-1 h-1 bg-border-default rounded-full" />
            <span>Free tier</span>
            <span className="w-1 h-1 bg-border-default rounded-full" />
            <span>&lt; 30s processing</span>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="glass rounded-[24px] overflow-hidden shadow-elevated border border-border-subtle aspect-[4/3] relative">
            {/* Browser Top Bar */}
            <div className="bg-background-card px-4 py-3 flex items-center gap-2 border-b border-border-subtle">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-error/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-warning/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-success/50" />
              </div>
              <div className="ml-4 px-3 py-1 bg-background-input rounded-md text-[10px] text-text-muted w-48 truncate">
                app.meetiq.io/results/q2-planning
              </div>
            </div>
            
            {/* Screenshot Placeholder with Gradient */}
            <div className="w-full h-full bg-gradient-to-br from-background-secondary to-background-card p-8 flex flex-col gap-6">
              <div className="h-4 w-1/3 bg-border-default rounded-full" />
              <div className="grid grid-cols-3 gap-4">
                <div className="h-24 bg-border-subtle rounded-xl" />
                <div className="h-24 bg-border-subtle rounded-xl" />
                <div className="h-24 bg-border-subtle rounded-xl" />
              </div>
              <div className="h-40 bg-border-subtle rounded-2xl w-full" />
            </div>
          </div>

          {/* Floating Badges */}
          <FloatingBadge 
            icon={CheckCircle2} 
            text="7 Action Items Extracted" 
            delay={0} 
            className="-top-6 -right-6" 
          />
          <FloatingBadge 
            icon={Scale} 
            text="4 Key Decisions" 
            delay={1} 
            className="bottom-12 -left-8" 
          />
          <FloatingBadge 
            icon={Zap} 
            text="Analysed in 5.2s" 
            delay={2} 
            className="-bottom-4 right-12 text-success" 
          />
        </motion.div>
      </div>
    </section>
  );
}
