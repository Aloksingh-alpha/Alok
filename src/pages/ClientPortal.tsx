import { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";
import { 
  LayoutDashboard, 
  Briefcase, 
  CreditCard, 
  Settings, 
  FileText, 
  ChevronRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  Bell,
  Search,
  Target,
  MessageSquare
} from "lucide-react";
import { GlassCard } from "../components/shared/SharedComponents";
import { cn } from "../lib/utils";

const data = [
  { name: "Mon", value: 400, growth: 240 },
  { name: "Tue", value: 300, growth: 139 },
  { name: "Wed", value: 900, growth: 980 },
  { name: "Thu", value: 200, growth: 390 },
  { name: "Fri", value: 780, growth: 480 },
  { name: "Sat", value: 480, growth: 380 },
  { name: "Sun", value: 600, growth: 430 },
];

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(count, value, { duration: 2, ease: [0.16, 1, 0.3, 1] });
    const unsubscribe = rounded.on("change", (v) => setDisplayValue(v));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [value, count, rounded]);

  return <span>{displayValue}{suffix}</span>;
}

const stats = [
  { label: "Project Health", value: 98, suffix: "%", icon: TrendingUp, color: "text-blue-400" },
  { label: "Active Sprints", value: 3, suffix: "", icon: Clock, color: "text-purple-400" },
  { label: "Milestones", value: 12, suffix: "/15", icon: CheckCircle2, color: "text-emerald-400" },
];

export default function ClientPortal() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12">
        {/* Sidebar */}
        <aside className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-white/20 px-4">Navigation</h2>
            <nav className="space-y-1">
              {[
                { id: "overview", label: "Neural Dashboard", icon: LayoutDashboard },
                { id: "projects", label: "Active Nodes", icon: Briefcase },
                { id: "messages", label: "Neural Chat", icon: MessageSquare },
                { id: "billing", label: "Financial Ops", icon: CreditCard },
                { id: "settings", label: "Core Config", icon: Settings },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group",
                    activeTab === item.id 
                      ? "bg-blue-600/10 text-blue-400 border border-blue-500/20" 
                      : "text-white/40 hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="font-display font-medium">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="pt-8 border-t border-white/5">
             <div className="p-6 glass rounded-2xl border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-30 transition-opacity">
                   <Target className="w-10 h-10"/>
                </div>
                <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-widest">Next Evolution</h3>
                <p className="text-[11px] text-white/40 mb-4 font-mono">Phase 04: Edge Scaling</p>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "82%" }}
                    className="h-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                  />
                </div>
                <div className="flex justify-between items-center mt-2">
                   <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">82% Sync</p>
                   <p className="text-[10px] text-white/20 font-mono italic">04.05.26</p>
                </div>
             </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="space-y-12">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-4xl font-display font-medium text-white mb-2">Initialize Pulse, <span className="text-blue-400 italic">Vanguard.</span></h1>
              <p className="text-white/40 font-mono text-xs uppercase tracking-widest">Neural Telemetry Optimized // System Status: Nominal</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-hover:text-blue-400 transition-colors" />
                <input 
                  placeholder="Query system logs..."
                  className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs font-mono focus:outline-none focus:border-blue-500/50 w-full md:w-64 transition-all"
                />
              </div>
              <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors relative">
                <Bell className="w-5 h-5 text-white/60" />
                <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,1)]" />
              </button>
            </div>
          </header>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((s) => (
              <GlassCard key={s.label} className="!p-6 flex items-center gap-4 border-white/10 hover:border-blue-500/30 transition-all duration-500">
                <div className={cn("p-3 rounded-2xl bg-white/5", s.color)}>
                  <s.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">{s.label}</p>
                  <p className="text-2xl font-display font-medium mt-0.5">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Analytics Chart */}
            <GlassCard className="lg:col-span-2 !p-8 border-white/10 bg-gradient-to-br from-blue-600/5 to-transparent">
               <div className="flex items-center justify-between mb-8">
                  <div className="space-y-1">
                    <h3 className="text-lg font-display font-medium text-white">Conversion Velocity</h3>
                    <p className="text-[10px] text-white/30 font-mono uppercase tracking-widest">Real-time throughput analytics</p>
                  </div>
                  <select className="bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase px-3 py-1 text-white/60 focus:outline-none">
                     <option>7 Days</option>
                     <option>30 Days</option>
                  </select>
               </div>
               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: "#ffffff20", fontSize: 10, fontFamily: "monospace" }} 
                        dy={10}
                      />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "#0b0b0b", border: "1px solid #ffffff10", borderRadius: "12px", color: "#fff", fontSize: "12px", fontFamily: "monospace" }}
                        itemStyle={{ color: "#3B82F6" }}
                        cursor={{ stroke: '#ffffff10', strokeWidth: 1 }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#3B82F6" 
                        strokeWidth={2}
                        fillOpacity={1} 
                        fill="url(#colorValue)" 
                        animationDuration={2000}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
               </div>
            </GlassCard>

            {/* Task List / Timeline */}
            <GlassCard className="!p-8 border-white/10">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-display font-medium text-white">System Tasks</h3>
                <button className="text-[10px] font-bold uppercase tracking-widest text-blue-400 hover:underline">Full Log</button>
              </div>
              <div className="space-y-6">
                {[
                  { label: "SEO Engine Optimization", status: "Done", icon: CheckCircle2, color: "text-emerald-400" },
                  { label: "Neural Training Loop", status: "Running", icon: Clock, color: "text-purple-400" },
                  { label: "Design Vector Mapping", status: "Active", icon: TrendingUp, color: "text-blue-400" },
                  { label: "Final Logic Audit", status: "Queued", icon: FileText, color: "text-white/20" },
                ].map((task) => (
                  <div key={task.label} className="flex items-center justify-between group cursor-pointer border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                       <task.icon className={cn("w-4 h-4", task.color)} />
                       <div>
                          <p className="text-xs text-white/60 group-hover:text-white transition-colors">{task.label}</p>
                          <p className="text-[9px] text-white/20 font-mono uppercase mt-0.5">{task.status}</p>
                       </div>
                    </div>
                    <ChevronRight className="w-3 h-3 text-white/20 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Invoices Row */}
          <div className="pt-12 border-t border-white/5">
            <h3 className="text-xl font-display font-medium text-white mb-8">Financial Operations</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[
                 { id: "#INV-024", amount: "$12,500", status: "Paid", date: "May 12" },
                 { id: "#INV-023", amount: "$8,000", status: "Processing", date: "May 01" },
                 { id: "#INV-022", amount: "$2,000", status: "Overdue", date: "Apr 24" }
               ].map(inv => (
                 <div key={inv.id} className="p-6 glass rounded-2xl border border-white/5 group hover:border-white/10 transition-all">
                    <div className="flex justify-between items-start mb-4">
                       <span className="text-[10px] font-mono text-white/20 uppercase">{inv.id}</span>
                       <span className={cn(
                         "text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border",
                         inv.status === "Paid" ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5" :
                         inv.status === "Processing" ? "border-blue-500/20 text-blue-400 bg-blue-500/5" :
                         "border-rose-500/20 text-rose-400 bg-rose-500/5"
                       )}>{inv.status}</span>
                    </div>
                    <div className="text-2xl font-display font-medium text-white mb-4">{inv.amount}</div>
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-white/20">
                       <span>{inv.date}</span>
                       <button className="text-blue-400 hover:text-white transition-colors flex items-center gap-1">Details <ChevronRight className="w-3 h-3" /></button>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
