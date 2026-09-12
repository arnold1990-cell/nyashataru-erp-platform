import { NavLink, Outlet } from "react-router-dom";
import { Bell, BookOpenCheck, FileCheck2, FileText, Globe2, GraduationCap, Home, KeyRound, Menu, SearchCheck, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { TopBar } from "./TopBar";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: Home },
  { to: "/verify/institution", label: "Verify Institution", icon: FileCheck2 },
  { to: "/verify/programme", label: "Verify Programme", icon: GraduationCap },
  { to: "/verify/qualification", label: "Check Qualification", icon: BookOpenCheck },
  { to: "/verify/scholarship", label: "Check Scholarship", icon: ShieldCheck },
  { to: "/verify/offer-letter", label: "Check Offer Letter", icon: FileText },
  { to: "/cross-border", label: "Cross-Border Recognition", icon: Globe2 },
  { to: "/countries", label: "Country Explorer", icon: Globe2 },
  { to: "/reports", label: "My Reports", icon: FileText },
  { to: "/saved-searches", label: "Saved Searches", icon: SearchCheck },
  { to: "/alerts", label: "Alerts", icon: Bell },
  { to: "/api-access", label: "API for Institutions", icon: KeyRound },
];

export function AppShell() {
  const [open, setOpen] = useState(false);

  return (
    <div className="app-shell">
      <button className="mobile-menu" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
      <aside className={`sidebar ${open ? "open" : ""}`} aria-label="Primary navigation">
        <button className="sidebar-close" onClick={() => setOpen(false)} aria-label="Close navigation"><X size={18} /></button>
        <NavLink to="/dashboard" className="brand" onClick={() => setOpen(false)}>
          <div className="brand-mark"><Globe2 size={30} /></div>
          <div><strong>QualiSure <span>AI</span></strong><small>Verify Before You Study</small></div>
        </NavLink>
        <nav className="nav-list">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <section className="promo-panel">
          <GraduationCap size={42} />
          <h3>Study Smart<br />Travel Safe<br />Build Your Future</h3>
          <p>Education Without Borders. Trust Without Doubt.</p>
        </section>
      </aside>
      {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="Close navigation overlay" />}
      <div className="main-frame">
        <TopBar />
        <main className="content"><Outlet /></main>
      </div>
    </div>
  );
}
