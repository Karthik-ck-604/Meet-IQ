import { X, Check } from "lucide-react";

export function StatsBar() {
  const stats = [
    { value: "< 30s", label: "End-to-end processing" },
    { value: "70%+", label: "Reduction in documentation time" },
    { value: "85%+", label: "Action item extraction accuracy" },
    { value: "125+", label: "Languages supported" },
  ];

  return (
    <div className="bg-background-secondary border-y border-border-subtle py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-x-0 md:divide-x divide-border-subtle">
        {stats.map((stat, i) => (
          <div key={i} className="flex flex-col items-center justify-center text-center px-4">
            <span className="text-4xl md:text-5xl font-heading font-bold mb-2">{stat.value}</span>
            <span className="text-xs text-text-muted uppercase tracking-wider">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PainSolution() {
  const pains = [
    "Manual note-taking during every meeting",
    "Action items discussed but never documented",
    "No task ownership — no accountability",
    "Deadlines mentioned verbally, forgotten by Friday",
    "20+ minutes writing recaps after every call",
  ];

  const solutions = [
    "AI summary generated automatically on upload",
    "Every action item captured with owner and deadline",
    "Task ownership extracted from transcript context",
    "Deadline detection and tracking built in",
    "Full structured output ready in under 30 seconds",
  ];

  return (
    <section id="features" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-xs font-bold tracking-[0.2em] text-accent-purple uppercase mb-4 block">The Problem</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold">Meetings Are Expensive. Most Outputs Are Lost.</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Before */}
        <div className="bg-background-card border-l-4 border-error rounded-2xl p-10">
          <span className="text-[10px] font-bold text-error uppercase tracking-widest mb-6 block">Before Meet IQ</span>
          <div className="space-y-5">
            {pains.map((pain, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="mt-1 p-0.5 bg-error/10 rounded-full">
                  <X className="w-3.5 h-3.5 text-error" />
                </div>
                <span className="text-text-secondary text-base leading-relaxed">{pain}</span>
              </div>
            ))}
          </div>
        </div>

        {/* After */}
        <div className="bg-gradient-to-br from-[#0F1628] to-[#1A2240] border border-border-accent/30 border-l-4 border-l-accent-purple rounded-2xl p-10 shadow-glow-sm">
          <span className="text-[10px] font-bold text-accent-purple uppercase tracking-widest mb-6 block">With Meet IQ</span>
          <div className="space-y-5">
            {solutions.map((sol, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="mt-1 p-0.5 bg-success/10 rounded-full">
                  <Check className="w-3.5 h-3.5 text-success" />
                </div>
                <span className="text-text-secondary text-base leading-relaxed">{sol}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
