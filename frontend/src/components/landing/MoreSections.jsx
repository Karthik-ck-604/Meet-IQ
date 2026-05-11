import { motion } from "framer-motion";
import { 
  User, Briefcase, Code, Plus, Minus, 
  CheckSquare, Scale, Mail, MessageSquare, Send 
} from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 max-w-5xl mx-auto px-6">
      <div className="bg-background-card border border-border-subtle rounded-[40px] overflow-hidden relative shadow-elevated">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent-purple/5 to-transparent -z-10" />
        
        <div className="grid lg:grid-cols-2">
          {/* Info Side */}
          <div className="p-10 lg:p-16 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-accent-purple uppercase mb-4 block">Get in touch</span>
              <h2 className="text-4xl font-heading font-bold mb-6">Let's talk about your <span className="gradient-text">intelligence needs.</span></h2>
              <p className="text-text-secondary leading-relaxed mb-10 max-w-sm">
                Have questions about enterprise plans or security? Our team is ready to help you optimize your meeting workflow.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent-purple/10 flex items-center justify-center text-accent-purple">
                    <Mail size={18} />
                  </div>
                  <span className="text-sm font-medium">support@meetiq.io</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                    <MessageSquare size={18} />
                  </div>
                  <span className="text-sm font-medium">Live Chat (Mon-Fri)</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Form Side */}
          <div className="p-10 lg:p-16 bg-white/[0.02] border-l border-border-subtle">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full bg-background-primary border border-border-subtle rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-accent-purple/50 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Work Email</label>
                <input 
                  type="email" 
                  required
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full bg-background-primary border border-border-subtle rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-accent-purple/50 transition-colors"
                  placeholder="john@company.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Message</label>
                <textarea 
                  required
                  value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                  rows="4"
                  className="w-full bg-background-primary border border-border-subtle rounded-xl px-5 py-3 text-sm focus:outline-none focus:border-accent-purple/50 transition-colors resize-none"
                  placeholder="Tell us about your team..."
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={status !== 'idle'}
                className="w-full btn-primary py-4 flex items-center justify-center gap-2 group"
              >
                {status === 'idle' && (
                  <>
                    <span>Send Message</span>
                    <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
                {status === 'sending' && (
                  <>
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                )}
                {status === 'success' && <span>Message Sent!</span>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PersonaSection() {
  const personas = [
    {
      icon: Briefcase,
      title: "Executives",
      body: "Get the high-level summary and critical decisions without sitting through hour-long calls.",
      color: "bg-accent-purple/10 text-accent-purple"
    },
    {
      icon: User,
      title: "Project Managers",
      body: "Track task ownership and deadlines automatically. No more manual follow-ups for recaps.",
      color: "bg-accent-blue/10 text-accent-blue"
    },
    {
      icon: Code,
      title: "Engineers",
      body: "Focus on the discussion, let AI capture the technical requirements and action items.",
      color: "bg-success/10 text-success"
    }
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-xs font-bold tracking-[0.2em] text-accent-purple uppercase mb-4 block">Who it's for</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold">Built for High-Velocity Teams</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {personas.map((p, i) => (
          <div key={i} className="bg-background-card border border-border-subtle rounded-3xl p-8 hover:border-border-accent transition-all">
            <div className={`w-14 h-14 rounded-2xl ${p.color} flex items-center justify-center mb-6`}>
              <p.icon className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-heading font-bold mb-4">{p.title}</h3>
            <p className="text-text-secondary text-sm leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ShowcaseSection() {
  return (
    <section className="py-24 bg-background-secondary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent-purple/5 blur-[120px] -z-10" />
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-accent-purple uppercase mb-4 block">Product Showcase</span>
          <h2 className="text-4xl font-heading font-bold mb-8">Interface Designed for Clarity</h2>
          <div className="space-y-6">
            <div className="p-6 bg-background-card border border-border-subtle rounded-2xl hover:border-accent-purple/30 transition-all">
              <h4 className="font-bold mb-2">Smart Highlighting</h4>
              <p className="text-xs text-text-muted">AI automatically highlights key phrases in the transcript for quick scanning.</p>
            </div>
            <div className="p-6 bg-background-card border border-border-subtle rounded-2xl hover:border-accent-purple/30 transition-all">
              <h4 className="font-bold mb-2">Instant Exports</h4>
              <p className="text-xs text-text-muted">Generate professional PDF reports with one click, perfectly formatted for stakeholders.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[16/10] bg-gradient-to-br from-background-primary to-background-card rounded-3xl border border-border-subtle shadow-elevated overflow-hidden p-4">
             <div className="w-full h-full bg-background-primary/40 rounded-2xl border border-white/5 p-6 space-y-4">
                <div className="h-4 w-1/4 bg-border-subtle rounded-full" />
                <div className="space-y-2">
                   <div className="h-2 w-full bg-border-subtle/50 rounded-full" />
                   <div className="h-2 w-full bg-border-subtle/50 rounded-full" />
                   <div className="h-2 w-2/3 bg-border-subtle/50 rounded-full" />
                </div>
                <div className="pt-6 grid grid-cols-2 gap-4">
                   <div className="h-32 bg-accent-purple/5 rounded-xl border border-accent-purple/20 p-4 flex flex-col justify-between">
                     <div className="flex items-center gap-2 text-accent-purple">
                       <CheckSquare size={16} />
                       <span className="text-[10px] font-bold uppercase tracking-widest">Action Items</span>
                     </div>
                     <div className="space-y-2.5">
                       <div className="flex items-center gap-2 opacity-80">
                         <div className="w-3 h-3 rounded-[3px] border border-accent-purple/50"></div>
                         <div className="h-1.5 w-20 bg-text-secondary/80 rounded-full"></div>
                       </div>
                       <div className="flex items-center gap-2 opacity-80">
                         <div className="w-3 h-3 rounded-[3px] border border-accent-purple/50"></div>
                         <div className="h-1.5 w-16 bg-text-secondary/80 rounded-full"></div>
                       </div>
                     </div>
                   </div>
                   <div className="h-32 bg-accent-blue/5 rounded-xl border border-accent-blue/20 p-4 flex flex-col justify-between">
                     <div className="flex items-center gap-2 text-accent-blue">
                       <Scale size={16} />
                       <span className="text-[10px] font-bold uppercase tracking-widest">Key Decisions</span>
                     </div>
                     <div className="space-y-2.5">
                       <div className="flex items-center gap-2 opacity-80">
                         <div className="w-1.5 h-1.5 rounded-full bg-accent-blue/60"></div>
                         <div className="h-1.5 w-24 bg-text-secondary/80 rounded-full"></div>
                       </div>
                       <div className="flex items-center gap-2 opacity-80">
                         <div className="w-1.5 h-1.5 rounded-full bg-accent-blue/60"></div>
                         <div className="h-1.5 w-14 bg-text-secondary/80 rounded-full"></div>
                       </div>
                     </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  const faqs = [
    { q: "Which file formats are supported?", a: "We support MP3 and WAV for audio (up to 100MB) and TXT or DOCX for transcripts. You can also paste text directly." },
    { q: "How accurate is the AI extraction?", a: "Meet IQ uses Gemini 2.0 Flash, achieving over 85% accuracy in identifying action items and decisions from clear business audio." },
    { q: "Is my data secure?", a: "Yes. All data is isolated per-user, encrypted in transit (TLS 1.3), and we use standard JWT authentication. We do not use your data for training." },
    { q: "Can I integrate with Jira?", a: "Yes! You can export action items directly to Jira or send complete reports to Slack channels." }
  ];

  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 max-w-3xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-heading font-bold">Frequently Asked Questions</h2>
      </div>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-background-card border border-border-subtle rounded-2xl overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              className="w-full px-6 py-5 flex items-center justify-between text-left"
            >
              <span className="font-bold text-sm">{faq.q}</span>
              {openIndex === i ? <Minus size={18} className="text-accent-purple" /> : <Plus size={18} className="text-text-muted" />}
            </button>
            {openIndex === i && (
              <div className="px-6 pb-5">
                <p className="text-sm text-text-secondary leading-relaxed">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
