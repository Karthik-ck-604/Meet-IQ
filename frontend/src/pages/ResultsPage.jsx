import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import { 
  FileDown, FileSpreadsheet, Share2, Copy, MessageSquare, CheckCircle2, 
  User, Calendar, AlertTriangle, ChevronDown, Plus, 
  Trash2, ExternalLink, Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useMeeting } from "../hooks/useMeetings";
import meetingService from "../services/meetingService";
import { formatDate } from "../utils/formatDate";

const Badge = ({ children, variant = 'info' }) => {
  const styles = {
    high: "bg-error/10 text-error border-error/20",
    medium: "bg-warning/10 text-warning border-warning/20",
    low: "bg-success/10 text-success border-success/20",
    info: "bg-accent-blue/10 text-accent-blue border-accent-blue/20",
    High: "bg-error/10 text-error border-error/20",
    Medium: "bg-warning/10 text-warning border-warning/20",
    Low: "bg-success/10 text-success border-success/20",
  };
  return (
    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest border ${styles[variant] || styles.info}`}>
      {children}
    </span>
  );
};

export default function ResultsPage() {
  const { id } = useParams();
  const { meeting, loading, error } = useMeeting(id);
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(true);
  const [isTranscriptVisible, setIsTranscriptVisible] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState("");

  const handleExportPDF = async () => {
    try {
      const blob = await meetingService.exportPDF(id);
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Meet_IQ_Report_${meeting.name.replace(/\s+/g, '_')}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (err) {
      alert("Failed to export PDF. Backend endpoint might not be available.");
    }
  };

  useEffect(() => {
    if (meeting) setEditedName(meeting.name);
  }, [meeting]);

  if (loading) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center py-40">
          <Loader2 className="w-12 h-12 text-accent-purple animate-spin mb-4" />
          <p className="text-text-muted font-medium">Loading Intelligence Report...</p>
        </div>
      </AppLayout>
    );
  }

  if (error || !meeting) {
    return (
      <AppLayout>
        <div className="text-center py-40">
          <div className="w-20 h-20 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-10 h-10 text-error" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Report Not Found</h2>
          <p className="text-text-muted mb-8">The meeting intelligence report you're looking for doesn't exist or you don't have access.</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {/* Header Bar */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 border-b border-border-subtle pb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            {isEditingName ? (
              <input 
                type="text" 
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                onBlur={() => setIsEditingName(false)}
                autoFocus
                className="text-2xl font-heading font-bold bg-background-input border border-accent-purple rounded-lg px-2 py-1 outline-none"
              />
            ) : (
              <h1 
                onClick={() => setIsEditingName(true)}
                className="text-2xl font-heading font-bold editable-text cursor-pointer hover:text-accent-purple transition-colors"
              >
                {editedName || meeting.name}
              </h1>
            )}
            <Badge variant="low">Processed in {(meeting.processing_time_ms / 1000).toFixed(1)}s</Badge>
          </div>
          <p className="text-sm text-text-muted flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Calendar size={14} /> {formatDate(meeting.meeting_date || meeting.created_at)}</span>
            <span className="w-1 h-1 bg-border-default rounded-full" />
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} /> AI Confidence: {Math.round(meeting.stt_confidence * 100)}%</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={handleExportPDF} className="btn-ghost flex items-center gap-2 text-xs py-2.5">
            <FileDown size={16} /> Export PDF
          </button>
          <button className="btn-ghost flex items-center gap-2 text-xs py-2.5">
            <FileSpreadsheet size={16} /> Export CSV
          </button>
          <button className="btn-ghost flex items-center gap-2 text-xs py-2.5">
            <Copy size={16} /> Copy All
          </button>
          <div className="h-8 w-[1px] bg-border-subtle mx-2" />
          <button className="p-2.5 bg-[#4A154B]/10 hover:bg-[#4A154B]/20 text-[#4A154B] border border-[#4A154B]/20 rounded-xl transition-all">
            <MessageSquare size={18} />
          </button>
          <button className="p-2.5 bg-accent-blue/10 hover:bg-accent-blue/20 text-accent-blue border border-accent-blue/20 rounded-xl transition-all">
            <ExternalLink size={18} />
          </button>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content (Left 2 Columns) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Summary Card */}
          <section className="bg-background-card border border-border-subtle rounded-3xl overflow-hidden">
            <button 
              onClick={() => setIsSummaryExpanded(!isSummaryExpanded)}
              className="w-full px-8 py-6 flex items-center justify-between hover:bg-background-input/50 transition-colors"
            >
              <h2 className="text-lg font-heading font-bold">Meeting Summary</h2>
              <ChevronDown className={`transition-transform duration-300 ${isSummaryExpanded ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {isSummaryExpanded && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-8 pb-8"
                >
                  <p className="text-text-secondary leading-relaxed text-base">
                    {meeting.summary || "No summary available for this meeting."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Action Items Table */}
          <section className="bg-background-card border border-border-subtle rounded-3xl overflow-hidden">
            <div className="px-8 py-6 flex items-center justify-between border-b border-border-subtle">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-heading font-bold">Action Items</h2>
                <span className="px-2 py-0.5 bg-accent-purple/10 text-accent-purple rounded-full text-[10px] font-bold tracking-widest">{meeting.action_items?.length || 0}</span>
              </div>
              <button className="text-xs font-bold text-accent-purple uppercase tracking-widest flex items-center gap-1.5 hover:underline">
                <Plus size={14} /> Add Item
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-background-input/50 border-b border-border-subtle">
                    <th className="px-8 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Task</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Owner</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest">Deadline</th>
                    <th className="px-4 py-4 text-[10px] font-bold text-text-muted uppercase tracking-widest text-right">Priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {meeting.action_items?.length > 0 ? meeting.action_items.map((item) => (
                    <tr key={item.id} className={`hover:bg-background-input/30 group transition-colors ${item.status === 'done' ? 'opacity-50' : ''}`}>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all cursor-pointer ${
                            item.status === 'done' ? 'bg-success border-success' : 'border-border-default'
                          }`}>
                            {item.status === 'done' && <CheckCircle2 size={12} className="text-background-primary" />}
                          </div>
                          <span className={`text-sm font-medium ${item.status === 'done' ? 'line-through' : ''}`}>{item.task}</span>
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-accent-purple/20 flex items-center justify-center text-[10px] font-bold">
                            {item.owner?.charAt(0) || 'U'}
                          </div>
                          <span className="text-xs text-text-secondary">{item.owner}</span>
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <span className="text-xs text-text-muted">{item.deadline ? formatDate(item.deadline) : "None"}</span>
                      </td>
                      <td className="px-4 py-5 text-right">
                        <Badge variant={item.priority}>{item.priority}</Badge>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan="4" className="px-8 py-10 text-center text-text-muted text-sm">
                        No action items extracted.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Transcript Panel Toggle */}
          <section className="bg-background-card border border-border-subtle rounded-3xl overflow-hidden">
            <button 
              onClick={() => setIsTranscriptVisible(!isTranscriptVisible)}
              className="w-full px-8 py-6 flex items-center justify-between hover:bg-background-input/50 transition-colors border-t border-border-subtle"
            >
              <div className="flex items-center gap-3">
                <MessageSquare size={18} className="text-text-muted" />
                <h2 className="text-sm font-bold uppercase tracking-widest text-text-muted">View Raw Transcript</h2>
              </div>
              <ChevronDown className={`transition-transform duration-300 ${isTranscriptVisible ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {isTranscriptVisible && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-8 pb-8"
                >
                  <div className="bg-background-primary rounded-2xl p-6 border border-border-subtle max-h-[500px] overflow-y-auto custom-scrollbar">
                    <pre className="text-xs text-text-secondary leading-relaxed font-mono whitespace-pre-wrap">
                      {meeting.transcript || "Transcript not available."}
                    </pre>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>

        {/* Sidebar Panel (Right 1 Column) */}
        <aside className="space-y-8">
          {/* Key Decisions Panel */}
          <section className="bg-background-card border border-border-subtle rounded-3xl p-6">
            <h2 className="text-lg font-heading font-bold mb-6 flex items-center gap-3">
              Key Decisions
              <span className="px-2 py-0.5 bg-accent-blue/10 text-accent-blue rounded-full text-[10px] font-bold tracking-widest">{meeting.key_decisions?.length || 0}</span>
            </h2>
            <div className="space-y-4">
              {meeting.key_decisions?.length > 0 ? meeting.key_decisions.map((decision, index) => (
                <div key={decision.id} className="flex gap-4 group">
                  <div className="w-7 h-7 shrink-0 rounded-full bg-background-input border border-border-subtle flex items-center justify-center text-[10px] font-bold">{index + 1}</div>
                  <p className="text-sm text-text-secondary leading-relaxed pt-0.5">
                    {decision.decision}
                  </p>
                </div>
              )) : (
                <p className="text-sm text-text-muted italic">No key decisions recorded.</p>
              )}
            </div>
            <button className="w-full mt-8 btn-ghost py-2 text-xs border-dashed border-border-default hover:border-accent-purple flex items-center justify-center gap-2">
              <Plus size={14} /> Add Decision
            </button>
          </section>

          {/* Meeting Metadata */}
          <section className="bg-background-card border border-border-subtle rounded-3xl p-6 text-sm">
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-widest mb-6">Metadata</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-text-muted">Input Type</span>
                <span className="capitalize">{meeting.input_type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Language</span>
                <span className="flex items-center gap-1.5"><Badge variant="info">{meeting.language}</Badge></span>
              </div>
              <div className="pt-4 border-t border-border-subtle">
                <div className="flex justify-between mb-2">
                  <span className="text-text-muted">AI Confidence Score</span>
                  <span className={meeting.stt_confidence > 0.8 ? "text-success" : "text-warning"}>
                    {Math.round(meeting.stt_confidence * 100)}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-background-input rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${meeting.stt_confidence > 0.8 ? "bg-success" : "bg-warning"}`} 
                    style={{ width: `${meeting.stt_confidence * 100}%` }} 
                  />
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </AppLayout>
  );
}
