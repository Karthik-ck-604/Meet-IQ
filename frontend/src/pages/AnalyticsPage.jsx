import AppLayout from "../components/layout/AppLayout";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from "recharts";
import { BarChart3, TrendingUp, Users, CheckCircle2, Calendar } from "lucide-react";

const data = [
  { name: "Mon", meetings: 4, items: 12 },
  { name: "Tue", meetings: 3, items: 8 },
  { name: "Wed", meetings: 6, items: 15 },
  { name: "Thu", meetings: 4, items: 10 },
  { name: "Fri", meetings: 7, items: 22 },
  { name: "Sat", meetings: 2, items: 4 },
  { name: "Sun", meetings: 1, items: 2 },
];

const priorityData = [
  { name: "High", value: 35, color: "#FF647C" },
  { name: "Medium", value: 45, color: "#FFB84D" },
  { name: "Low", value: 20, color: "#00D68F" },
];

const StatCard = ({ label, value, icon: Icon, color }) => (
  <div className="bg-background-card border border-border-subtle rounded-3xl p-6">
    <div className={`p-3 rounded-2xl border border-border-subtle w-fit mb-4 bg-${color}/10`}>
      <Icon className={`w-6 h-6 text-${color}`} />
    </div>
    <p className="text-3xl font-bold mb-1">{value}</p>
    <p className="text-xs text-text-muted uppercase tracking-widest font-semibold">{label}</p>
  </div>
);

export default function AnalyticsPage() {
  return (
    <AppLayout>
      <header className="mb-12">
        <h1 className="text-3xl font-heading font-bold mb-2">Workspace Analytics</h1>
        <p className="text-text-muted">Deep insights into your team's meeting efficiency and action item throughput.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard label="Total Meetings" value="48" icon={BarChart3} color="accent-purple" />
        <StatCard label="Action Items" value="124" icon={CheckCircle2} color="success" />
        <StatCard label="Avg. Confidence" value="92%" icon={TrendingUp} color="accent-blue" />
        <StatCard label="Active Owners" value="12" icon={Users} color="warning" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-background-card border border-border-subtle rounded-[32px] p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-heading font-bold">Meeting Activity</h2>
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-accent-purple" /> Meetings</span>
              <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-accent-blue" /> Action Items</span>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorMeetings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C5CFF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#7C5CFF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorItems" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4DA3FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4DA3FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#5C6A82', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#5C6A82', fontSize: 12 }} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1B2333', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="meetings" stroke="#7C5CFF" strokeWidth={3} fillOpacity={1} fill="url(#colorMeetings)" />
                <Area type="monotone" dataKey="items" stroke="#4DA3FF" strokeWidth={3} fillOpacity={1} fill="url(#colorItems)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Breakdown */}
        <div className="bg-background-card border border-border-subtle rounded-[32px] p-8">
          <h2 className="text-xl font-heading font-bold mb-8">Priority Mix</h2>
          <div className="h-[250px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <p className="text-2xl font-bold">124</p>
              <p className="text-[10px] text-text-muted uppercase font-bold tracking-widest">Total</p>
            </div>
          </div>
          
          <div className="mt-8 space-y-4">
            {priorityData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-medium text-text-secondary">{item.name} Priority</span>
                </div>
                <span className="text-xs font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Top Owners Table */}
      <div className="bg-background-card border border-border-subtle rounded-[32px] p-8">
        <h2 className="text-xl font-heading font-bold mb-8">Action Item Ownership</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Karthik C", role: "Product Lead", count: 24, progress: 85 },
            { name: "Priya S", role: "UI Designer", count: 18, progress: 65 },
            { name: "Amit K", role: "Backend Dev", count: 32, progress: 45 },
          ].map((owner) => (
            <div key={owner.name} className="p-6 bg-background-primary border border-border-subtle rounded-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center font-bold">
                  {owner.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold">{owner.name}</p>
                  <p className="text-[10px] text-text-muted uppercase tracking-widest">{owner.role}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-text-muted">Completion Rate</span>
                  <span className="font-bold">{owner.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-background-card rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-accent-purple rounded-full" 
                    style={{ width: `${owner.progress}%` }} 
                  />
                </div>
                <p className="text-[10px] text-text-muted mt-2 uppercase tracking-widest">{owner.count} Active Items</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
