import { Link, NavLink, useNavigate } from "react-router-dom";
import { 
  Brain, LayoutDashboard, CheckSquare, Scale, BarChart3, 
  History, PlusCircle, Link2, Settings, HelpCircle, 
  ChevronLeft, LogOut 
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export default function AppSidebar({ onCloseMobile }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const navItems = [
    { label: "Overview", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Action Items", icon: CheckSquare, path: "/action-items" },
    { label: "Decisions", icon: Scale, path: "/decisions" },
    { label: "Analytics", icon: BarChart3, path: "/analytics" },
    { label: "History", icon: History, path: "/history" },
  ];

  const workspaceItems = [
    { label: "Integrations", icon: Link2, path: "/integrations" },
    { label: "Settings", icon: Settings, path: "/settings" },
    { label: "Support", icon: HelpCircle, path: "/support" },
  ];

  const handleLogout = () => {
    if (confirm("Are you sure you want to sign out?")) {
      logout();
      navigate("/login");
    }
  };

  const getInitials = (name) => {
    if (!name) return "??";
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  return (
    <aside className="w-[280px] h-full bg-background-secondary border-r border-border-subtle flex flex-col">
      {/* Header */}
      <div className="p-6 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-3">
          <Brain className="w-7 h-7 text-accent-purple" />
          <span className="text-xl font-heading font-bold">Meet IQ</span>
        </Link>
        {onCloseMobile && (
          <button 
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 hover:bg-background-card rounded-lg text-text-muted transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      <div className="flex-grow px-4 py-4 space-y-8 overflow-y-auto custom-scrollbar">
        {/* Main Nav */}
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                  isActive
                    ? "bg-accent-purple/10 text-accent-purple border-l-[3px] border-accent-purple"
                    : "text-text-secondary hover:bg-background-card hover:text-white border-l-[3px] border-transparent"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={20} className={isActive ? "text-accent-purple" : "text-text-muted group-hover:text-white"} />
                  <span className="text-sm font-medium">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
          
          <Link
            to="/upload"
            onClick={onCloseMobile}
            className="flex items-center gap-3 px-4 py-3 rounded-xl mt-4 bg-accent-purple text-white shadow-glow-sm hover:brightness-110 transition-all"
          >
            <PlusCircle size={20} />
            <span className="text-sm font-semibold">New Analysis</span>
          </Link>
        </div>

        {/* Workspace */}
        <div className="space-y-1">
          <span className="px-4 text-[10px] font-bold text-text-muted uppercase tracking-widest block mb-2">Workspace</span>
          {workspaceItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                  isActive
                    ? "bg-accent-purple/10 text-accent-purple border-l-[3px] border-accent-purple"
                    : "text-text-secondary hover:bg-background-card hover:text-white border-l-[3px] border-transparent"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={20} className={isActive ? "text-accent-purple" : "text-text-muted group-hover:text-white"} />
                  <span className="text-sm font-medium">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Footer / User */}
      <div className="p-4 border-t border-border-subtle mt-auto">
        <div 
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 hover:bg-background-card rounded-xl cursor-pointer transition-colors group"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center font-bold text-xs">
            {getInitials(user?.full_name)}
          </div>
          <div className="flex-grow min-w-0">
            <p className="text-xs font-semibold truncate">{user?.full_name || 'Loading...'}</p>
            <p className="text-[10px] text-text-muted truncate">{user?.email || 'Please wait'}</p>
          </div>
          <LogOut size={16} className="text-text-muted group-hover:text-error transition-colors" />
        </div>
      </div>
    </aside>
  );
}
