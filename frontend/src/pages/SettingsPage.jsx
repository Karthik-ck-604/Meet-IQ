import { useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import { User, Bell, Shield, Link2, Save, LogOut, ChevronRight, Globe, Moon } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const SettingItem = ({ icon: Icon, label, description, children }) => (
  <div className="flex items-start gap-6 py-6 border-b border-border-subtle last:border-0">
    <div className="p-3 bg-background-primary border border-border-subtle rounded-2xl shrink-0">
      <Icon size={20} className="text-accent-purple" />
    </div>
    <div className="flex-grow min-w-0">
      <h3 className="text-sm font-bold mb-1">{label}</h3>
      <p className="text-xs text-text-muted mb-4">{description}</p>
      {children}
    </div>
  </div>
);

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("general");

  const tabs = [
    { id: "general", label: "General", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "integrations", label: "Integrations", icon: Link2 },
  ];

  return (
    <AppLayout>
      <header className="mb-10">
        <h1 className="text-3xl font-heading font-bold mb-2">Workspace Settings</h1>
        <p className="text-text-muted">Manage your personal preferences and team integrations.</p>
      </header>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Navigation */}
        <aside className="lg:col-span-1 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? "bg-accent-purple/10 text-accent-purple font-bold" 
                  : "text-text-secondary hover:bg-background-card hover:text-white"
              }`}
            >
              <tab.icon size={18} />
              <span className="text-sm">{tab.label}</span>
            </button>
          ))}
          <div className="pt-8 px-4">
            <button 
              onClick={logout}
              className="flex items-center gap-3 text-error text-sm font-bold hover:opacity-80 transition-opacity"
            >
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </aside>

        {/* Content */}
        <main className="lg:col-span-3 bg-background-card border border-border-subtle rounded-[32px] p-8 lg:p-10">
          {activeTab === "general" && (
            <div className="animate-fadeInUp">
              <h2 className="text-xl font-heading font-bold mb-8">Personal Information</h2>
              
              <SettingItem 
                icon={User} 
                label="Full Name" 
                description="Your name as it appears across the platform and in meeting reports."
              >
                <div className="max-w-md">
                  <input 
                    type="text" 
                    defaultValue={user?.full_name} 
                    className="w-full bg-background-input border border-border-subtle rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent-purple"
                  />
                </div>
              </SettingItem>

              <SettingItem 
                icon={Globe} 
                label="Default Language" 
                description="The primary language used for meeting transcription and intelligence."
              >
                <select className="bg-background-input border border-border-subtle rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent-purple">
                  <option>English (IN)</option>
                  <option>English (US)</option>
                  <option>Hindi</option>
                </select>
              </SettingItem>

              <div className="mt-10 flex justify-end">
                <button className="btn-primary flex items-center gap-2">
                  <Save size={18} /> Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === "integrations" && (
            <div className="animate-fadeInUp">
              <h2 className="text-xl font-heading font-bold mb-8">External Connections</h2>
              
              <div className="space-y-6">
                <div className="p-6 bg-background-primary border border-border-subtle rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#4A154B] rounded-xl flex items-center justify-center text-white">
                      <span className="font-bold">S</span>
                    </div>
                    <div>
                      <h4 className="font-bold">Slack</h4>
                      <p className="text-xs text-text-muted">Export reports directly to channels.</p>
                    </div>
                  </div>
                  <button className="btn-ghost py-2 text-xs">Configure</button>
                </div>

                <div className="p-6 bg-background-primary border border-border-subtle rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#0052CC] rounded-xl flex items-center justify-center text-white">
                      <span className="font-bold">J</span>
                    </div>
                    <div>
                      <h4 className="font-bold">Jira</h4>
                      <p className="text-xs text-text-muted">Create issues from action items.</p>
                    </div>
                  </div>
                  <button className="btn-ghost py-2 text-xs">Connect</button>
                </div>
              </div>
            </div>
          )}

          {activeTab !== "general" && activeTab !== "integrations" && (
            <div className="flex flex-col items-center justify-center py-20 text-center opacity-50">
              <Shield size={48} className="text-text-muted mb-4" />
              <p className="text-sm font-medium">This section is coming soon.</p>
            </div>
          )}
        </main>
      </div>
    </AppLayout>
  );
}
