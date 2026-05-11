import { useState } from 'react';
import { Info, Code, Calendar, Send, ExternalLink, Link2, Eye, EyeOff } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';

export default function IntegrationsPage() {
  const [slackConnected, setSlackConnected] = useState(false);
  const [jiraConnected, setJiraConnected] = useState(true); // Demo state
  const [webhookConfigured, setWebhookConfigured] = useState(false);
  
  const [showJiraToken, setShowJiraToken] = useState(false);
  const [showWebhookSecret, setShowWebhookSecret] = useState(false);

  const totalConnected = [slackConnected, jiraConnected, webhookConfigured].filter(Boolean).length;

  return (
    <AppLayout>
      {/* HEADER */}
      <div className="mb-8">
        <h1 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-3xl font-bold text-white mb-1">
          Integrations
        </h1>
        <p className="text-[#5C6A82] text-sm">Connect Meet IQ to your existing team workflow tools.</p>
      </div>

      {/* STATUS BANNER */}
      {totalConnected === 0 && (
        <div className="bg-[#4DA3FF]/10 border border-[#4DA3FF]/20 rounded-[14px] px-5 py-3.5 mb-8 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#4DA3FF] shrink-0 mt-0.5" />
          <p className="text-[#4DA3FF] text-sm font-medium">
            Connect at least one integration to enable one-click sharing from your reports.
          </p>
        </div>
      )}

      {/* INTEGRATION CARDS GRID */}
      <div className="grid md:grid-cols-2 gap-5 mb-8">
        
        {/* CARD 1 — SLACK */}
        <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-3xl p-7 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#4A154B] fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.523-2.522v-2.522h2.523zM15.165 17.688a2.527 2.527 0 0 1-2.523-2.523 2.526 2.526 0 0 1 2.523-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.52h-6.313z"/>
                </svg>
              </div>
              <h3 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-lg font-bold text-white">Slack</h3>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest ${slackConnected ? 'bg-[#00D68F]/10 text-[#00D68F]' : 'bg-[#5C6A82]/10 text-[#5C6A82]'}`}>
              {slackConnected ? 'Connected' : 'Not Connected'}
            </div>
          </div>
          <p className="text-sm text-[#A8B3CF] mb-5">
            Post meeting summaries and action items directly to a Slack channel.
          </p>
          <div className="h-px bg-[rgba(255,255,255,0.06)] mb-5 w-full"></div>
          
          <div className="mt-auto">
            {!slackConnected ? (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#5C6A82] uppercase tracking-wider pl-1">Webhook URL</label>
                  <input type="text" placeholder="https://hooks.slack.com/services/..." className="w-full bg-[#121826] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#5C6A82] focus:border-[#7C5CFF]/50 focus:outline-none" />
                </div>
                <button onClick={() => setSlackConnected(true)} className="w-full bg-[#7C5CFF] hover:brightness-110 text-white rounded-full py-2.5 text-sm font-semibold transition-all">
                  Connect Slack
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#5C6A82] uppercase tracking-wider">Channel:</span>
                  <div className="bg-[#121826] border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-1.5 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#00D68F]"></div>
                    <span className="text-xs font-semibold text-white">#general</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button className="flex-1 bg-transparent border border-[rgba(255,255,255,0.1)] hover:border-[#7C5CFF]/40 text-white rounded-full py-2 text-sm font-medium transition-all">
                    Change Channel
                  </button>
                  <button onClick={() => setSlackConnected(false)} className="px-5 bg-transparent border border-[rgba(255,255,255,0.1)] hover:border-[#FF647C]/40 text-[#FF647C] rounded-full py-2 text-sm font-medium transition-all">
                    Disconnect
                  </button>
                </div>
                <button className="w-full flex items-center justify-center gap-2 bg-transparent border border-[rgba(255,255,255,0.1)] hover:border-white/30 text-[#A8B3CF] hover:text-white rounded-full py-2 text-sm font-medium transition-all mt-3">
                  <Send className="w-3.5 h-3.5" /> Test Connection
                </button>
              </div>
            )}
          </div>
        </div>

        {/* CARD 2 — JIRA */}
        <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-3xl p-7 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#0052CC]/10 border border-[#0052CC]/20 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                <span className="text-xl font-extrabold text-[#4DA3FF] font-heading">J</span>
              </div>
              <h3 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-lg font-bold text-white">Jira</h3>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest ${jiraConnected ? 'bg-[#00D68F]/10 text-[#00D68F]' : 'bg-[#5C6A82]/10 text-[#5C6A82]'}`}>
              {jiraConnected ? 'Connected' : 'Not Connected'}
            </div>
          </div>
          <p className="text-sm text-[#A8B3CF] mb-5">
            Auto-create Jira tickets from extracted action items with owner and deadline.
          </p>
          <div className="h-px bg-[rgba(255,255,255,0.06)] mb-5 w-full"></div>
          
          <div className="mt-auto">
            {!jiraConnected ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[#5C6A82] uppercase tracking-wider pl-1">Jira Domain</label>
                    <input type="text" placeholder="yourteam.atlassian.net" className="w-full bg-[#121826] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#5C6A82] focus:border-[#7C5CFF]/50 focus:outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[#5C6A82] uppercase tracking-wider pl-1">Project Key</label>
                    <input type="text" placeholder="PROJ" className="w-full bg-[#121826] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#5C6A82] focus:border-[#7C5CFF]/50 focus:outline-none" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#5C6A82] uppercase tracking-wider pl-1">API Token</label>
                  <div className="relative">
                    <input type={showJiraToken ? "text" : "password"} placeholder="ATATT3xFfGF0..." className="w-full bg-[#121826] border border-[rgba(255,255,255,0.08)] rounded-xl pl-4 pr-10 py-2.5 text-sm text-white placeholder-[#5C6A82] focus:border-[#7C5CFF]/50 focus:outline-none" />
                    <button onClick={() => setShowJiraToken(!showJiraToken)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6A82] hover:text-white">
                      {showJiraToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <button onClick={() => setJiraConnected(true)} className="w-full bg-[#7C5CFF] hover:brightness-110 text-white rounded-full py-2.5 text-sm font-semibold transition-all mt-2">
                  Connect Jira
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#5C6A82] uppercase tracking-wider">Project:</span>
                  <div className="bg-[#121826] border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-1.5 flex items-center gap-2">
                    <span className="text-xs font-bold text-[#4DA3FF]">ENG</span>
                    <span className="text-[10px] text-[#A8B3CF]">meetiq.atlassian.net</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button onClick={() => setJiraConnected(false)} className="flex-1 bg-transparent border border-[rgba(255,255,255,0.1)] hover:border-[#FF647C]/40 text-[#FF647C] rounded-full py-2 text-sm font-medium transition-all">
                    Disconnect
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 bg-transparent border border-[rgba(255,255,255,0.1)] hover:border-white/30 text-[#A8B3CF] hover:text-white rounded-full py-2 text-sm font-medium transition-all">
                    <Send className="w-3.5 h-3.5" /> Test
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* WEBHOOK (Full Width) */}
      <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-3xl p-7 mb-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#121826] border border-[rgba(255,255,255,0.08)] rounded-xl flex items-center justify-center shrink-0">
              <Code className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 style={{ fontFamily: 'DM Sans, sans-serif' }} className="text-lg font-bold text-white">Custom Webhook</h3>
              <p className="text-sm text-[#A8B3CF]">Send meeting intelligence to any custom endpoint via HTTP POST.</p>
            </div>
          </div>
          {webhookConfigured && (
            <div className="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-widest bg-[#00D68F]/10 text-[#00D68F]">
              Active
            </div>
          )}
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mt-6 p-6 bg-[#121826] rounded-2xl border border-[rgba(255,255,255,0.04)]">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[#5C6A82] uppercase tracking-wider pl-1">Endpoint URL</label>
              <input type="text" placeholder="https://your-api.com/webhook/meetings" className="w-full bg-[#1B2333] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#5C6A82] focus:border-[#7C5CFF]/50 focus:outline-none" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-[#5C6A82] uppercase tracking-wider pl-1">Secret Key (Optional)</label>
              <div className="relative">
                <input type={showWebhookSecret ? "text" : "password"} placeholder="Verify signatures with this key" className="w-full bg-[#1B2333] border border-[rgba(255,255,255,0.08)] rounded-xl pl-4 pr-10 py-2.5 text-sm text-white placeholder-[#5C6A82] focus:border-[#7C5CFF]/50 focus:outline-none" />
                <button onClick={() => setShowWebhookSecret(!showWebhookSecret)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C6A82] hover:text-white">
                  {showWebhookSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-end gap-3">
            <div className="flex gap-3">
              <button className="flex-1 bg-transparent border border-[rgba(255,255,255,0.1)] hover:border-white/30 text-white rounded-full py-2.5 text-sm font-medium transition-all flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Send Payload
              </button>
              <button onClick={() => setWebhookConfigured(true)} className="flex-1 bg-[#7C5CFF] hover:brightness-110 text-white rounded-full py-2.5 text-sm font-semibold transition-all">
                Save Webhook
              </button>
            </div>
            {webhookConfigured && (
              <p className="text-xs text-[#5C6A82] text-center mt-2">
                Last sent: {new Date().toLocaleDateString('en-GB')} at {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* COMING SOON */}
      <h3 className="text-[#A8B3CF] font-bold text-sm mb-4 pl-1">Coming Soon</h3>
      <div className="grid md:grid-cols-2 gap-5 opacity-60">
        <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-3xl p-6 relative overflow-hidden group cursor-not-allowed">
          <div className="absolute top-4 right-4 bg-[#4DA3FF]/12 text-[#4DA3FF] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
            Coming Soon
          </div>
          <div className="w-10 h-10 bg-[#121826] rounded-xl flex items-center justify-center mb-4">
            <span className="text-white font-serif font-bold text-lg">N</span>
          </div>
          <h4 className="font-bold text-white text-lg mb-1">Notion</h4>
          <p className="text-sm text-[#A8B3CF]">Sync decisions and action items directly to a Notion database.</p>
        </div>
        
        <div className="bg-[#1B2333] border border-[rgba(255,255,255,0.06)] rounded-3xl p-6 relative overflow-hidden group cursor-not-allowed">
          <div className="absolute top-4 right-4 bg-[#4DA3FF]/12 text-[#4DA3FF] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
            Coming Soon
          </div>
          <div className="w-10 h-10 bg-[#121826] rounded-xl flex items-center justify-center mb-4">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <h4 className="font-bold text-white text-lg mb-1">Google Calendar</h4>
          <p className="text-sm text-[#A8B3CF]">Add meeting follow-ups directly to your calendar.</p>
        </div>
      </div>

    </AppLayout>
  );
}
