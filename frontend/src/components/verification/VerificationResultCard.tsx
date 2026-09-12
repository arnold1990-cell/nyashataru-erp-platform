import { Bookmark, Download, ExternalLink, Share2 } from "lucide-react";
import { useState } from "react";
import { reportService } from "../../services/reportService";
import type { EvidenceSource } from "../../types/evidence";
import type { VerificationResult } from "../../types/verification";
import { statusMeta } from "../../utils/status";
import { EvidenceDrawer } from "../evidence/EvidenceDrawer";

export function VerificationResultCard({ result }: { result: VerificationResult }) {
  const [evidence, setEvidence] = useState<{ sources: EvidenceSource[]; explanation?: string } | null>(null);
  const [message, setMessage] = useState("");
  const meta = statusMeta[result.overallRisk];
  const StatusIcon = meta.icon;

  const save = async () => {
    await reportService.saveReport(result);
    setMessage("Saved to My Reports.");
  };

  const share = async () => {
    await navigator.clipboard?.writeText(`${result.institutionName} verification: ${meta.label}`);
    setMessage("Share link copied.");
  };

  const download = () => {
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${result.id}-qualisure-report.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage("Report downloaded.");
  };

  return (
    <section className="card result-card">
      <header className="result-header">
        <div className="shield-large"><StatusIcon size={42} /></div>
        <div>
          <h2>{result.institutionName} <ExternalLink size={18} /></h2>
          <p>{result.location}</p>
          <div className="pill-row">
            <span className="pill green">{result.institutionType}</span>
            <span className="pill green">{result.recognitionStatus}</span>
            {result.whedStatus && <span className="pill blue">{result.whedStatus}</span>}
          </div>
        </div>
        <div className="assessment">
          <small>Overall Assessment</small>
          <span className={meta.className}><StatusIcon size={18} /> {meta.label}</span>
          <small>Based on official sources and recognition rules</small>
        </div>
      </header>
      <div className="result-rows">
        {result.rows.map((row) => {
          const RowIcon = statusMeta[row.status].icon;
          return (
            <div className="result-row" key={row.id}>
              <strong>{row.label}</strong>
              <span><RowIcon size={18} /> {row.text}</span>
              <button type="button" onClick={() => setEvidence({ sources: row.evidence, explanation: row.aiExplanation })}>View Evidence</button>
            </div>
          );
        })}
      </div>
      <footer className="action-row">
        <button className="primary-action" type="button" onClick={download}><Download size={18} /> Download Full Report</button>
        <button type="button" onClick={save}><Bookmark size={18} /> Save to My Reports</button>
        <button type="button" onClick={share}><Share2 size={18} /> Share Result</button>
      </footer>
      {message && <p className="success-message">{message}</p>}
      <EvidenceDrawer open={!!evidence} sources={evidence?.sources || []} explanation={evidence?.explanation} onClose={() => setEvidence(null)} />
    </section>
  );
}
