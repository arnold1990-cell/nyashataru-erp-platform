import { Building2, FileJson, Landmark, ShieldCheck } from "lucide-react";

export function ApiAccessPage() {
  const cards = [
    ["Bulk verification", "Submit large verification batches for admissions, HR, compliance or agency review.", FileJson],
    ["API access", "Connect institutional systems to QualiSure verification workflows.", ShieldCheck],
    ["Employer verification", "Support hiring checks with reportable evidence and limitations.", Building2],
    ["Government integration", "Prepare workflows for official source and registry integrations.", Landmark],
  ];
  return (
    <div className="page-stack">
      <section className="api-hero"><h1>API for Institutions</h1><p>Verification infrastructure for universities, employers, agencies and government partners.</p><div><button onClick={() => alert("Request captured in mock mode.")}>Request Access</button><button onClick={() => alert("API documentation placeholder.")}>View API Documentation</button></div></section>
      <section className="feature-grid">{cards.map(([title, text, Icon]) => <article className="card" key={String(title)}><Icon size={28} /><h2>{String(title)}</h2><p>{String(text)}</p></article>)}</section>
    </div>
  );
}
