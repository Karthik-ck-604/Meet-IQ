import { CloudUpload, BrainCircuit, Rocket, Activity, CheckSquare, Gavel, BarChart3, Download, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export function HowItWorks() {
  const steps = [
    {
      id: "01",
      icon: CloudUpload,
      title: "Upload Your Meeting",
      body: "Drop in an MP3 or WAV audio file, upload a TXT or DOCX transcript, or paste your text directly. Supports up to 100 MB.",
      color: "text-accent-purple",
    },
    {
      id: "02",
      icon: BrainCircuit,
      title: "Neural Analysis Engine",
      body: "Google Cloud Speech-to-Text transcribes your audio. Gemini 2.0 Flash performs deep semantic extraction of intelligence.",
      color: "text-accent-blue",
    },
    {
      id: "03",
      icon: Rocket,
      title: "Intelligence Report Ready",
      body: "Your complete intelligence report is ready in under 30 seconds. Export as PDF or CSV. Push directly to Slack or Jira.",
      color: "text-success",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-xs font-bold tracking-[0.2em] text-accent-purple uppercase mb-4 block">Process</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold">Three Steps to Total Meeting Clarity</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 relative">
        {/* Connector Line (Desktop) */}
        <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-[1px] border-t border-dashed border-border-default -translate-y-1/2 -z-10" />
        
        {steps.map((step, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8 }}
            className="bg-background-card border border-border-subtle rounded-3xl p-8 hover:border-border-accent transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-8">
              <div className={`w-14 h-14 rounded-full bg-background-primary border-2 border-accent-purple flex items-center justify-center text-xl font-bold font-heading`}>
                {step.id}
              </div>
              <step.icon className={`w-9 h-9 ${step.color}`} />
            </div>
            <h3 className="text-xl font-heading font-semibold mb-4">{step.title}</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{step.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function FeatureGrid() {
  const features = [
    {
      icon: Activity,
      title: "AI Audio Transcription",
      body: "Google Cloud STT converts MP3 and WAV to clean, timestamped text with auto-detection across 125+ languages.",
    },
    {
      icon: CheckSquare,
      title: "Action Item Intelligence",
      body: "Pulls every task with its assigned owner, deadline, and priority level automatically from conversation context.",
    },
    {
      icon: Gavel,
      title: "Key Decisions Archive",
      body: "Surfaces every strategic decision made during the meeting for a searchable, permanent, audit-ready record.",
    },
    {
      icon: BarChart3,
      title: "Productivity Analytics",
      body: "Track meeting volume, action item completion rates, team velocity, and AI confidence trends across history.",
    },
    {
      icon: Download,
      title: "One-Click Export",
      body: "Download a polished PDF intelligence report or a structured CSV instantly, ready to share with your team.",
    },
    {
      icon: ShieldCheck,
      title: "Enterprise Security",
      body: "JWT auth, HTTPS/TLS 1.3, per-user data isolation, and WCAG 2.1 AA compliance. Your data never leaves your scope.",
    },
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-xs font-bold tracking-[0.2em] text-accent-purple uppercase mb-4 block">Capabilities</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold">Everything You Need. Nothing You Don't.</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="bg-background-card border border-border-subtle rounded-3xl p-8 hover:border-border-accent transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-accent-purple/10 flex items-center justify-center mb-6">
              <feature.icon className="w-6 h-6 text-accent-purple" />
            </div>
            <h3 className="text-lg font-heading font-semibold mb-3">{feature.title}</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{feature.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
