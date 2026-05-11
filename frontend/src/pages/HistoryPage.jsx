import AppLayout from "../components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Search, Filter, History as HistoryIcon, ArrowUpRight, CheckCircle2, Clock, FileText, Loader2 } from "lucide-react";
import { useMeetings } from "../hooks/useMeetings";
import { formatDate } from "../utils/formatDate";

export default function HistoryPage() {
  const { meetings, loading } = useMeetings();

  return (
    <AppLayout>
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2">Intelligence History</h1>
          <p className="text-text-muted">Access all your past meeting analyses and reports.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search reports..." 
              className="bg-background-card border border-border-subtle rounded-xl pl-10 pr-4 py-2 text-sm focus:border-accent-purple outline-none w-[240px]"
            />
          </div>
          <button className="p-2 bg-background-card border border-border-subtle rounded-xl text-text-muted hover:text-white">
            <Filter size={18} />
          </button>
        </div>
      </header>

      {loading ? (
        <div className="flex justify-center py-40">
          <Loader2 className="w-12 h-12 text-accent-purple animate-spin" />
        </div>
      ) : meetings.length > 0 ? (
        <div className="bg-background-card border border-border-subtle rounded-[32px] overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-background-input/50 border-b border-border-subtle">
                <th className="px-8 py-5 text-[10px] font-bold text-text-muted uppercase tracking-widest">Meeting Report</th>
                <th className="px-4 py-5 text-[10px] font-bold text-text-muted uppercase tracking-widest">Date</th>
                <th className="px-4 py-5 text-[10px] font-bold text-text-muted uppercase tracking-widest">Items</th>
                <th className="px-4 py-5 text-[10px] font-bold text-text-muted uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold text-text-muted uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {meetings.map((meeting) => (
                <tr key={meeting.id} className="hover:bg-background-input/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-background-primary border border-border-subtle rounded-2xl group-hover:border-accent-purple transition-colors">
                        <FileText size={20} className="text-accent-purple" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{meeting.name}</p>
                        <p className="text-[10px] text-text-muted uppercase tracking-wider mt-0.5">{meeting.input_type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-6">
                    <span className="text-sm text-text-secondary">{formatDate(meeting.meeting_date || meeting.created_at)}</span>
                  </td>
                  <td className="px-4 py-6">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-accent-purple" />
                        <span className="text-sm">{meeting.action_items?.length || 0}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-6">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md ${
                      meeting.processing_status === 'complete' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                    }`}>
                      {meeting.processing_status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <Link 
                      to={`/results/${meeting.id}`}
                      className="inline-flex items-center gap-2 text-xs font-bold text-accent-purple uppercase tracking-widest hover:underline"
                    >
                      View Report <ArrowUpRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-40 bg-background-card border border-dashed border-border-subtle rounded-[40px]">
          <div className="w-20 h-20 bg-background-primary border border-border-subtle rounded-full flex items-center justify-center mx-auto mb-6">
            <HistoryIcon className="w-10 h-10 text-text-muted" />
          </div>
          <h2 className="text-2xl font-heading font-bold mb-2">No Reports Yet</h2>
          <p className="text-text-muted mb-10 max-w-sm mx-auto">Upload your first meeting to see it appear in your intelligence history.</p>
          <Link to="/upload" className="btn-primary">Analyse Your First Meeting</Link>
        </div>
      )}
    </AppLayout>
  );
}
