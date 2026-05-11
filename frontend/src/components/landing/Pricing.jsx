import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";

export function PricingSection() {
  const tiers = [
    {
      name: "Starter",
      price: "₹0",
      sub: "Free Forever",
      features: ["5 meetings/month", "TXT/DOCX only", "Basic dashboard", "CSV export"],
      missing: ["Audio upload", "PDF export", "Full history", "Analytics"],
      cta: "Get Started",
      path: "/login",
      featured: false,
    },
    {
      name: "Pro",
      price: "₹499",
      sub: "/ month",
      features: ["Unlimited meetings", "Audio upload", "PDF + CSV export", "Full history", "Advanced Analytics"],
      missing: [],
      cta: "Start Pro Trial",
      path: "/register",
      featured: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      sub: "Contact Sales",
      features: ["Slack + Jira Sync", "Team workspaces", "Admin controls", "Webhooks", "Priority support"],
      missing: [],
      cta: "Contact Us",
      path: "/contact",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 max-w-5xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-xs font-bold tracking-[0.2em] text-accent-purple uppercase mb-4 block">Pricing</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold">Start Free. Scale as You Grow.</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {tiers.map((tier, i) => (
          <div
            key={i}
            className={`relative bg-background-card border rounded-3xl p-8 flex flex-col ${
              tier.featured ? "border-accent-purple shadow-glow-sm scale-105 z-10" : "border-border-subtle"
            }`}
          >
            {tier.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-purple text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Most Popular
              </span>
            )}
            <div className="mb-8">
              <h3 className="text-xl font-heading font-bold mb-2">{tier.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">{tier.price}</span>
                <span className="text-text-muted text-sm">{tier.sub}</span>
              </div>
            </div>

            <div className="space-y-4 mb-10 flex-grow">
              {tier.features.map((f, j) => (
                <div key={j} className="flex items-center gap-3 text-sm">
                  <Check className="w-4 h-4 text-success shrink-0" />
                  <span className="text-text-secondary">{f}</span>
                </div>
              ))}
              {tier.missing.map((f, j) => (
                <div key={j} className="flex items-center gap-3 text-sm opacity-50">
                  <X className="w-4 h-4 text-text-muted shrink-0" />
                  <span className="text-text-muted">{f}</span>
                </div>
              ))}
            </div>

            {tier.name === "Enterprise" ? (
              <a href="#contact" className="btn-ghost w-full text-center block py-3">
                {tier.cta}
              </a>
            ) : (
              <Link to={tier.path} className={`${tier.featured ? "btn-primary w-full" : "btn-ghost w-full"} text-center block py-3`}>
                {tier.cta}
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
