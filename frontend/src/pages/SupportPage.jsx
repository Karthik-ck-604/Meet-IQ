import { useState } from 'react';
import { 
  Search, BookOpen, Code, Link2, AlertCircle, ExternalLink, 
  Mail, GitBranch, Activity, ChevronDown, ChevronUp
} from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';

export default function SupportPage() {
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const quickLinks = [
    { title: 'Getting Started', desc: 'Upload your first meeting and generate a report', icon: BookOpen, color: '#7C5CFF' },
    { title: 'API Reference', desc: 'REST API endpoints, authentication, and response schemas', icon: Code, color: '#4DA3FF' },
    { title: 'Integrations Guide', desc: 'Connect Slack, Jira, and custom webhooks', icon: Link2, color: '#FFB84D' },
    { title: 'Troubleshooting', desc: 'Common issues, error codes, and solutions', icon: AlertCircle, color: '#FF647C' },
  ];

  const faqs = [
    { q: "What file formats does Meet IQ support?", a: "Audio: MP3 and WAV files up to 100 MB. Text: TXT and DOCX transcript files. You can also paste transcript text directly." },
    { q: "How accurate is the action item extraction?", a: "Gemini 2.0 Flash achieves over 85% accuracy on clear transcripts. Each action item includes a confidence score so you can review low-confidence extractions before saving." },
    { q: "Is my meeting content private and secure?", a: "Yes. All data is encrypted in transit via HTTPS/TLS 1.3, stored with per-user JWT isolation, and never shared beyond the Google and Gemini APIs used for processing. Audio files are deleted immediately after transcription." },
    { q: "How long does processing take?", a: "Typically under 30 seconds end-to-end. AI extraction alone takes under 10 seconds for a standard one-hour meeting transcript." },
    { q: "Can I edit the transcript before AI extraction?", a: "Yes. After upload, you are shown the raw transcript with full edit capability — correct errors or remove sensitive content before the AI processes it." },
    { q: "What happens if audio quality is poor?", a: "Google Speech-to-Text returns a partial transcript with a low-confidence warning. You will be prompted to review and clean it before extraction begins." },
    { q: "Can I integrate with Slack or Jira?", a: "Yes. Go to Integrations in the sidebar. Connect your Slack workspace or Jira account and push summaries and action items with one click from any intelligence report." },
    { q: "What languages are supported?", a: "Google Cloud STT supports over 125 languages for transcription. AI extraction is currently optimised for English. Multi-language extraction is planned for v2.0." },
  ];

  return (
    <AppLayout>
      {/* HEADER */}
      <div className="mb-8">
        <h1 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-3xl font-bold text-white mb-1">
          Support
        </h1>
        <p className="text-[#5C6A82] text-sm">Get help, read the docs, or contact the Meet IQ team.</p>
      </div>

      {/* SEARCH BAR */}
      <div className="relative w-full max-w-3xl mb-12">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5C6A82]" />
        <input 
          type="text" 
          placeholder="Search documentation, guides, FAQs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#1B2333] border border-[rgba(255,255,255,0.08)] rounded-[16px] pl-12 pr-6 h-[52px] text-[15px] text-white placeholder-[#5C6A82] focus:outline-none focus:border-[#7C5CFF]/50 transition-colors shadow-sm"
        />
      </div>

      {/* QUICK LINKS */}
      <div className="mb-12">
        <h3 className="text-[#5C6A82] text-[13px] uppercase tracking-widest font-bold mb-4 ml-1">Quick Links</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((link, idx) => (
            <a key={idx} href="#" className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[20px] p-5 hover:border-[#7C5CFF]/40 hover:-translate-y-0.5 transition-all group relative block">
              <ExternalLink className="absolute top-4 right-4 w-3.5 h-3.5 text-[#5C6A82] group-hover:text-white transition-colors" />
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${link.color}1A` }} // 1A is ~10% opacity
              >
                <link.icon className="w-5 h-5" style={{ color: link.color }} />
              </div>
              <h4 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-[15px] font-bold text-white mb-1">{link.title}</h4>
              <p className="text-[13px] text-[#5C6A82] leading-relaxed">{link.desc}</p>
            </a>
          ))}
        </div>
      </div>

      {/* CONTACT & RESOURCES */}
      <div className="mb-12">
        <h3 className="text-[#5C6A82] text-[13px] uppercase tracking-widest font-bold mb-4 ml-1">Contact & Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[20px] p-6 flex flex-col h-full">
            <Mail className="w-6 h-6 text-[#7C5CFF] mb-4" />
            <h4 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-lg font-bold text-white mb-2">Email Support</h4>
            <p className="text-sm text-[#A8B3CF] mb-6 flex-grow">Response within 24 hours on business days.</p>
            <a href="mailto:support@meetiq.io" className="text-sm font-semibold text-[#7C5CFF] hover:underline flex items-center gap-1.5">
              Send Email <span className="text-[10px]">→</span>
            </a>
          </div>

          <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[20px] p-6 flex flex-col h-full">
            <GitBranch className="w-6 h-6 text-[#A8B3CF] mb-4" />
            <h4 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-lg font-bold text-white mb-2">GitHub Repository</h4>
            <p className="text-sm text-[#A8B3CF] mb-6 flex-grow">Report bugs or contribute to Meet IQ open source.</p>
            <a href="#" className="text-sm font-semibold text-white hover:underline flex items-center gap-1.5">
              View on GitHub <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[20px] p-6 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-6 h-6 text-[#00D68F]" />
              <div className="w-2 h-2 rounded-full bg-[#00D68F] animate-pulse"></div>
            </div>
            <h4 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-lg font-bold text-white mb-2">System Status</h4>
            <div className="bg-[#00D68F]/10 text-[#00D68F] text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md inline-block w-max mb-3">
              All Systems Operational
            </div>
            <p className="text-sm text-[#A8B3CF] mb-6 flex-grow">Real-time uptime and incident reports.</p>
            <a href="#" className="text-sm font-semibold text-white hover:underline flex items-center gap-1.5">
              View Status Page <span className="text-[10px]">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* FAQ SECTION */}
      <div className="max-w-3xl">
        <h2 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-xl font-bold text-white mb-5 ml-1">
          Frequently Asked Questions
        </h2>
        <div className="space-y-2">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className={`bg-[#1B2333] border rounded-[14px] overflow-hidden transition-all duration-300 ${openFaq === idx ? 'border-[#7C5CFF]/40' : 'border-[rgba(255,255,255,0.06)]'}`}
            >
              <button 
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left px-5 py-4 flex items-center justify-between focus:outline-none"
              >
                <span className="text-[15px] font-medium text-white pr-4">{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-5 h-5 text-[#7C5CFF] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#5C6A82] shrink-0" />
                )}
              </button>
              <div 
                className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="w-full h-px bg-[rgba(255,255,255,0.04)] mb-3"></div>
                <p className="text-[#A8B3CF] text-[14px] leading-[1.7]">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
