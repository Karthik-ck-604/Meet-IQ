import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Scale, FileText, Search, Calendar, 
  ExternalLink, ChevronUp, ChevronDown, Copy, Check, Loader2
} from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import meetingService from '../services/meetingService';

export default function DecisionsPage() {
  const [decisions, setDecisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchDecisions = async () => {
      try {
        const data = await meetingService.getDecisions();
        const grouped = data.reduce((acc, curr) => {
          const meetingId = curr.meeting;
          if (!acc[meetingId]) {
            acc[meetingId] = {
              meetingId: meetingId,
              meetingName: curr.meeting_name || 'Untitled Meeting',
              meetingDate: curr.created_at,
              decisions: []
            };
          }
          acc[meetingId].decisions.push({
            id: curr.id,
            text: curr.decision
          });
          return acc;
        }, {});
        setDecisions(Object.values(grouped));
      } catch (err) {
        console.error("Failed to fetch decisions:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDecisions();
  }, []);

const DecisionGroup = ({ meeting }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-3xl overflow-hidden mb-4">
      {/* Group Header */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-[rgba(255,255,255,0.02)] transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-[#7C5CFF]/10 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-[#7C5CFF]" />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-white">{meeting.meetingName}</h3>
            <div className="flex items-center gap-1.5 mt-1">
              <Calendar className="w-3 h-3 text-[#5C6A82]" />
              <span className="text-[11px] text-[#A8B3CF]">
                {new Date(meeting.meetingDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
              <span className="text-[#5C6A82] mx-1">·</span>
              <span className="text-[11px] font-semibold text-[#7C5CFF]">{meeting.decisions.length} Decisions</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link 
            to={`/results/${meeting.meetingId}`}
            onClick={(e) => e.stopPropagation()}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.1)] text-[#A8B3CF] hover:text-white hover:bg-[rgba(255,255,255,0.05)] transition-colors text-xs font-medium"
          >
            View Report <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <div className="text-[#5C6A82]">
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>
      </div>

      {/* Group Body */}
      {isOpen && (
        <div className="border-t border-[rgba(255,255,255,0.06)]">
          {meeting.decisions.map((decision, idx) => (
            <div key={decision.id} className="px-6 py-4 border-b border-[rgba(255,255,255,0.04)] last:border-0 flex items-start gap-4 group">
              <div className="w-6 h-6 rounded-full bg-[#121826] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[10px] font-bold text-[#5C6A82] shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <p className="text-sm text-[#A8B3CF] leading-[1.65] flex-grow pr-4">
                {decision.text}
              </p>
              <button 
                onClick={() => handleCopy(decision.id, decision.text)}
                className={`p-1.5 rounded-md transition-all shrink-0 mt-0.5 ${
                  copiedId === decision.id 
                    ? 'text-[#00D68F] bg-[#00D68F]/10 opacity-100' 
                    : 'text-[#5C6A82] hover:text-white hover:bg-[rgba(255,255,255,0.05)] opacity-0 group-hover:opacity-100'
                }`}
                title="Copy decision"
              >
                {copiedId === decision.id ? <Check className="w-[14px] h-[14px]" /> : <Copy className="w-[14px] h-[14px]" />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

  const filteredMeetings = decisions.map(meeting => {
    const matchesMeeting = meeting.meetingName.toLowerCase().includes(search.toLowerCase());
    const filteredDecisions = meeting.decisions.filter(d => d.text.toLowerCase().includes(search.toLowerCase()));
    
    if (matchesMeeting || filteredDecisions.length > 0) {
      return {
        ...meeting,
        decisions: filteredDecisions.length > 0 ? filteredDecisions : meeting.decisions
      };
    }
    return null;
  }).filter(Boolean);

  const totalMeetings = decisions.length;
  const totalDecisions = decisions.reduce((acc, curr) => acc + curr.decisions.length, 0);

  const handleExportPDF = () => {
    if (decisions.length === 0) {
      alert("No meetings found. There are no key decisions to export.");
      return;
    }
    // Mock export functionality for global decisions page
    const blob = new Blob(["Mock PDF Export: Key Decisions"], {type: 'application/pdf'});
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Meet_IQ_Decisions.pdf`);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
  };

  return (
    <AppLayout>
      {loading ? (
        <div className="flex flex-col items-center justify-center py-40">
          <Loader2 className="w-12 h-12 text-[#7C5CFF] animate-spin mb-4" />
          <p className="text-[#5C6A82] font-medium">Synthesizing Strategic Decisions...</p>
        </div>
      ) : (
        <>
          {/* HEADER ROW */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-3xl font-bold text-white mb-1">
            Key Decisions
          </h1>
          <p className="text-[#5C6A82] text-sm">Every strategic decision documented across all your intelligence reports.</p>
        </div>
        <button onClick={handleExportPDF} className="flex items-center gap-2 px-4 py-2 border border-[rgba(255,255,255,0.1)] hover:border-[#7C5CFF]/40 text-white rounded-full text-sm font-medium transition-all bg-transparent self-start sm:self-auto shrink-0">
          <FileText className="w-4 h-4" />
          Export PDF
        </button>
      </div>

      {/* SUMMARY ROW */}
      <div className="flex flex-wrap gap-4 mb-8">
        <div className="flex items-center gap-3 bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[14px] px-4 py-2.5">
          <Scale className="w-4 h-4 text-[#7C5CFF]" />
          <span className="text-white font-bold text-lg leading-none">{totalDecisions}</span>
          <span className="text-[#5C6A82] text-xs uppercase tracking-wider font-semibold">Total Decisions</span>
        </div>
        <div className="flex items-center gap-3 bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-[14px] px-4 py-2.5">
          <FileText className="w-4 h-4 text-[#4DA3FF]" />
          <span className="text-white font-bold text-lg leading-none">{totalMeetings}</span>
          <span className="text-[#5C6A82] text-xs uppercase tracking-wider font-semibold">Meetings</span>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="relative max-w-[480px] mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C6A82]" />
        <input 
          type="text" 
          placeholder="Search decisions or meeting names..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#1B2333] border border-[rgba(255,255,255,0.08)] rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-[#5C6A82] focus:outline-none focus:border-[#7C5CFF]/50 transition-colors"
        />
      </div>

      {/* DECISION GROUPS */}
      <div className="space-y-4">
        {filteredMeetings.length > 0 ? (
          filteredMeetings.map(meeting => (
            <DecisionGroup key={meeting.meetingId} meeting={meeting} />
          ))
        ) : (
          <div className="py-24 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-[#7C5CFF]/10 rounded-2xl flex items-center justify-center mb-5">
              <Scale className="w-7 h-7 text-[#7C5CFF]" />
            </div>
            <p className="text-white font-medium mb-1">No decisions found</p>
            <p className="text-[#5C6A82] text-sm max-w-sm">
              We couldn't find any decisions matching your search. Try a different term.
            </p>
          </div>
        )}
        </div>
      </>
      )}
    </AppLayout>
  );
}
