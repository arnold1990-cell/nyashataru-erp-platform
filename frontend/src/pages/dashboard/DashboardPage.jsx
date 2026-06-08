import { useEffect, useMemo, useState } from "react";
import { BarChart3, Briefcase, DollarSign, LayoutDashboard, ListChecks, Settings, TrendingUp, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiClient";
import GlassCard from "../../components/GlassCard";
import CrudModule from "../../components/CrudModule";
import { useAuth } from "../../context/AuthContext";
import { moduleConfigs, moduleTabMap } from "./modules/moduleConfigs";
import BookingManagementPage from "./BookingManagementPage";

const tabs = ["Dashboard", "Bookings", "Leads", "Clients", "Campaigns", "Billing", "Reports", "Tasks", "Settings"];
const sideNav = [
  { tab: "Dashboard", icon: LayoutDashboard },
  { tab: "Bookings", icon: Briefcase },
  { tab: "Leads", icon: TrendingUp },
  { tab: "Clients", icon: Users },
  { tab: "Campaigns", icon: BarChart3 },
  { tab: "Billing", icon: DollarSign },
  { tab: "Reports", icon: Briefcase },
  { tab: "Tasks", icon: ListChecks },
  { tab: "Settings", icon: Settings },
];

export default function DashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [overview, setOverview] = useState({});
  const [globalSearch, setGlobalSearch] = useState("");

  useEffect(() => {
    api.get("/dashboard/overview").then((res) => setOverview(res.data)).catch(() => setOverview({}));
  }, []);

  const cards = useMemo(() => ([
    { label: "Today's Bookings", value: overview.todaysBookings ?? 0 },
    { label: "Pending Bookings", value: overview.pendingBookings ?? 0 },
    { label: "New Leads from Bookings", value: overview.newLeadsFromBookings ?? 0 },
    { label: "Pending Tasks", value: overview.pendingTasks ?? 0 },
    { label: "Active Clients", value: overview.activeClients ?? 0 },
    { label: "Overdue Invoices", value: overview.overdueInvoices ?? 0 },
    { label: "Monthly Revenue", value: overview.monthlyRevenue ?? 0 },
    { label: "Average ROI", value: overview.averageRoi ?? 0 },
  ]), [overview]);

  const chartData = [
    { metric: "Bookings", value: Number(overview.pendingBookings || 0) },
    { metric: "Leads", value: Number(overview.newLeadsFromBookings || 0) },
    { metric: "Revenue", value: Number(overview.monthlyRevenue || 0) },
    { metric: "Tasks", value: Number(overview.pendingTasks || 0) },
  ];

  const moduleKey = moduleTabMap[activeTab];

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[92px_1fr]">
        <aside className="glass-card flex flex-row justify-center gap-3 rounded-3xl p-4 lg:flex-col">
          {sideNav.map(({ tab, icon: Icon }) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-2xl p-3 ${activeTab === tab ? "bg-white/90" : "soft-pill"}`}>
              <Icon size={18} color="#0F4C97" />
            </button>
          ))}
        </aside>

        <main className="glass-card rounded-3xl p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-[#0F4C97]">GENIES BUSINESS CONSULTANCY</p>
              <h2 className="text-2xl font-semibold text-[#0F4C97]">Client Growth Command Center</h2>
              <p className="text-xs text-[#0F4C97]">From leads to results, all in one system.</p>
            </div>
            <button className="soft-pill rounded-xl px-4 py-2" onClick={() => { logout(); navigate("/login", { replace: true }); }}>Logout</button>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            <input className="field" placeholder="Search module" value={globalSearch} onChange={(e) => setGlobalSearch(e.target.value)} />
            {tabs.map((tab) => <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-xl px-3 py-2 text-sm ${activeTab === tab ? "bg-white/85 text-[#0F4C97]" : "soft-pill"}`}>{tab}</button>)}
          </div>

          {activeTab === "Dashboard" && (
            <>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {cards.map((card) => (
                  <GlassCard key={card.label} className="rounded-2xl p-4">
                    <p className="text-sm text-[#0F4C97]">{card.label}</p>
                    <p className="text-2xl font-bold text-[#0F4C97]">{card.value}</p>
                  </GlassCard>
                ))}
              </div>
              <div className="mt-4 h-72 rounded-2xl border border-white/70 bg-white/75 p-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e8d8f6" />
                    <XAxis dataKey="metric" stroke="#0F4C97" />
                    <YAxis stroke="#0F4C97" />
                    <Tooltip />
                    <Bar dataKey="value" fill="#0F4C97" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {activeTab === "Bookings" ? <BookingManagementPage /> : null}
          {moduleKey && activeTab !== "Bookings" ? <CrudModule config={moduleConfigs[moduleKey]} globalQuery={globalSearch} /> : null}

          {activeTab === "Settings" && (
            <GlassCard>
              <h3 className="text-lg font-semibold text-[#0F4C97]">Roadmap Placeholders</h3>
              <p className="mt-2 text-sm text-[#0F4C97]">Phase 2: Strategy Engine, Content Planner, Automation Layer</p>
              <p className="mt-1 text-sm text-[#0F4C97]">Phase 3: Client Portal, AI Insights, Full SaaS product</p>
            </GlassCard>
          )}
        </main>
      </div>
    </div>
  );
}
