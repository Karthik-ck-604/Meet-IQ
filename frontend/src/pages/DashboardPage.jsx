import AppLayout from "../components/layout/AppLayout";
import { Link } from "react-router-dom";
import { Plus, ArrowUpRight, ArrowDownRight, Clock, CheckSquare, Scale, BrainCircuit, Loader2 } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useMeetings } from "../hooks/useMeetings";
import { formatDate } from "../utils/formatDate";

const StatCard = ({ label, value, trend, trendValue, icon: Icon }) => (
  <div className="bg-background-card border border-border-subtle rounded-3xl p-6">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-background-primary rounded-2xl border border-border-subtle">
        <Icon className="w-6 h-6 text-accent-purple" />
      </div>
      {trendValue && (
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
          trend === 'up' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
        }`}>
          {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {trendValue}
        </div>
      )}
    </div>
    <p className="text-3xl font-bold mb-1">{value}</p>
    <p className="text-xs text-text-muted uppercase tracking-widest font-semibold">{label}</p>
  </div>
);

const ReportCard = ({ id, name, date, status, items_count, decisions_count }) => (
  <div className="bg-background-card border border-border-subtle rounded-2xl p-5 hover:border-border-accent transition-all group">
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="font-heading font-bold text-lg group-hover:text-accent-purple transition-colors">{name}</h3>
        <p className="text-xs text-text-muted">{date ? formatDate(date) : "N/A"}</p>
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md ${
        status === 'complete' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
      }`}>
        {status}
      </span>
    </div>
    <div className="flex gap-4 mb-6">
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-accent-purple/10 rounded-lg">
          <CheckSquare size={14} className="text-accent-purple" />
        </div>
        <span className="text-xs text-text-secondary font-medium">{items_count || 0} Items</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="p-1.5 bg-accent-blue/10 rounded-lg">
          <Scale size={14} className="text-accent-blue" />
        </div>
        <span className="text-xs text-text-secondary font-medium">{decisions_count || 0} Decisions</span>
      </div>
    </div>
    <Link to={`/results/${id}`} className="w-full btn-ghost py-2 text-xs flex items-center justify-center gap-2">
      View Report <ArrowUpRight size={14} />
    </Link>
  </div>
);

export default function DashboardPage() {
  const { user } = useAuth();
  const { meetings, loading } = useMeetings();

  const recentReports = meetings.slice(0, 3);
  const totalMeetings = meetings.length;
  const totalActionItems = meetings.reduce((acc, m) => acc + (m.items_count || 0), 0);

  return (
    <AppLayout>
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2">
            Good morning, {user?.full_name?.split(' ')[0] || 'there'}
          </h1>
          <p className="text-text-muted">Here's your meeting intelligence overview.</p>
        </div>
        <Link to="/upload" className="btn-primary flex items-center gap-2 shadow-glow-lg animate-pulse-glow">
          <Plus size={20} />
          <span>New Analysis</span>
        </Link>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard label="Total Meetings" value={totalMeetings} trend="up" trendValue={totalMeetings > 0 ? "8%" : null} icon={BrainCircuit} />
        <StatCard label="Action Items" value={totalActionItems} trend="up" trendValue={totalActionItems > 0 ? "12%" : null} icon={CheckSquare} />
        <StatCard label="Completion Rate" value="67%" trend="down" trendValue="2%" icon={Scale} />
        <StatCard label="Avg. Process Time" value="5.2s" trend="up" trendValue="0.4s" icon={Clock} />
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-heading font-bold">Recent Intelligence Reports</h2>
          <Link to="/history" className="text-xs font-bold text-accent-purple uppercase tracking-widest hover:underline">View All History</Link>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 text-accent-purple animate-spin" />
          </div>
        ) : recentReports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentReports.map(report => (
              <ReportCard 
                key={report.id} 
                id={report.id}
                name={report.name}
                date={report.created_at}
                status={report.processing_status}
                items_count={report.action_items?.length}
                decisions_count={report.key_decisions?.length}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-background-card border border-dashed border-border-subtle rounded-3xl">
            <div className="w-20 h-20 bg-accent-purple/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <BrainCircuit className="w-10 h-10 text-accent-purple" />
            </div>
            <h3 className="text-xl font-bold mb-2">No Intelligence Reports Yet</h3>
            <p className="text-text-muted mb-8 max-w-sm mx-auto">Upload your first meeting to generate your first AI intelligence report.</p>
            <Link to="/upload" className="btn-primary inline-flex">Upload Meeting</Link>
          </div>
        )}
      </section>
    </AppLayout>
  );
}
