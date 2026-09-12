import { BookOpen, Globe2, GraduationCap, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { reportService } from "../../services/reportService";
import { useQuery } from "@tanstack/react-query";
import { statusMeta } from "../../utils/status";
import { useMockApi } from "../../api/apiClient";

export function WhyVerifyCard() {
  const items = ["Official government and accreditation sources", "Programme-level verification", "Country-specific recognition rules", "AI-powered risk analysis", "Scholarship and agent fraud detection", "Global coverage"];
  return (
    <section className="card why-card"><h2>Why Verify with QualiSure AI?</h2>{items.map((item) => <p key={item}><ShieldCheck size={19} /> {item}</p>)}</section>
  );
}

export function RecognitionTable() {
  if (!useMockApi()) {
    return (
      <section className="card">
        <div className="card-title"><h2>Recognition in Selected Countries</h2><Link to="/countries">View All Countries</Link></div>
        <p className="muted">Run a verification to retrieve recognition requirements from the QualiSure backend.</p>
      </section>
    );
  }

  const rows = [
    ["South Africa", "Formal Evaluation Required", "SAQA"],
    ["Botswana", "Likely Acceptable", "BQA"],
    ["United Kingdom", "Generally Recognised", "UK ENIC"],
    ["Canada", "Formal Evaluation Required", "WES / IQAS"],
    ["United States", "Evaluator Requirements Vary", "NACES members"],
    ["Australia", "Generally Recognised", "AEI / TEQSA"],
  ];
  return (
    <section className="card"><div className="card-title"><h2>Recognition in Selected Countries</h2><Link to="/countries">View All Countries</Link></div><div className="mini-table">{rows.map(([country, status, authority]) => <div key={country}><strong>{country}</strong><span className="pill amber">{status}</span><span>{authority}</span></div>)}</div></section>
  );
}

export function RecentVerifications() {
  const { data = [] } = useQuery({ queryKey: ["reports"], queryFn: reportService.listReports });
  return (
    <section className="card"><h2>Recent Verifications</h2><div className="mini-table reports-mini">{data.slice(0, 4).map((report) => <div key={report.id}><span>{report.date}</span><strong>{report.institution}</strong><span>{report.studyCountry}</span><span className={statusMeta[report.risk].className}>{statusMeta[report.risk].label}</span><Link to={`/reports/${report.id}`}>View</Link></div>)}</div></section>
  );
}

export function ResourceCard() {
  const resources = ["Global University Database", "Foreign Qualification Authorities", "Recognition Guidelines", "Credential Evaluation", "Professional Regulators", "Education Scam Guidance"];
  return <section className="card"><h2>Useful Resources</h2><div className="resource-grid">{resources.map((item) => <button key={item} type="button"><BookOpen size={18} /> {item}</button>)}</div></section>;
}

export function SubscribeCard() {
  return (
    <section className="card subscribe-card">
      <div><h2>Stay Informed</h2><p>Get alerts for accreditation, programme, scholarship and recognition-rule changes.</p></div>
      <form onSubmit={(event) => { event.preventDefault(); alert("Subscription saved in mock mode."); }}>
        <input type="email" required placeholder="you@example.com" aria-label="Email address" />
        <button type="submit">Subscribe</button>
      </form>
    </section>
  );
}

export function KeyInformation() {
  if (!useMockApi()) {
    return <section className="card key-info"><h2>Key Information</h2><p><strong>Status</strong><span>Needs Verification</span></p><p><strong>Evidence</strong><span>No institution selected</span></p></section>;
  }

  return <section className="card key-info"><h2>Key Information</h2><p><strong>University Type</strong><span>Public</span></p><p><strong>Website</strong><a href="https://www.example.ac.in">example.ac.in</a></p><p><strong>Location</strong><span>New Delhi, India</span></p><p><strong>WHED ID</strong><span>IND-1234</span></p><p><strong>Last Checked</strong><span>12 Sep 2026</span></p></section>;
}

export function BenefitStrip() {
  const benefits = [
    ["Trusted Sources", ShieldCheck],
    ["Global Coverage", Globe2],
    ["AI-Powered Insights", GraduationCap],
    ["Fast & Reliable", BookOpen],
    ["Be Safer, Study Smarter", ShieldCheck],
  ];
  return <div className="benefit-strip">{benefits.map(([label, Icon]) => <span key={String(label)}><Icon size={24} /> {String(label)}</span>)}</div>;
}
