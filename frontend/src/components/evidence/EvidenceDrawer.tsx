import { X } from "lucide-react";
import type { EvidenceSource } from "../../types/evidence";

interface Props {
  open: boolean;
  sources: EvidenceSource[];
  explanation?: string;
  onClose: () => void;
}

export function EvidenceDrawer({ open, sources, explanation, onClose }: Props) {
  if (!open) return null;
  return (
    <div className="modal-layer" role="presentation" onMouseDown={onClose}>
      <aside className="evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="evidence-title" onMouseDown={(event) => event.stopPropagation()}>
        <header>
          <div>
            <p className="eyebrow">Official evidence</p>
            <h2 id="evidence-title">Evidence Sources</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close evidence"><X size={18} /></button>
        </header>
        {sources.map((source) => (
          <article className="evidence-source" key={source.id}>
            <dl>
              <dt>Authority</dt><dd>{source.authority}</dd>
              <dt>Source title</dt><dd>{source.title}</dd>
              <dt>Source URL</dt><dd><a href={source.sourceUrl} target="_blank" rel="noreferrer">{source.sourceUrl}</a></dd>
              <dt>Country</dt><dd>{source.country}</dd>
              <dt>Rule applied</dt><dd>{source.excerpt || "Rule text unavailable in mock response."}</dd>
              <dt>Date published</dt><dd>{source.publicationDate || "Not supplied"}</dd>
              <dt>Date checked</dt><dd>{source.lastChecked || "Not supplied"}</dd>
              <dt>Confidence</dt><dd>{source.confidence ? `${Math.round(source.confidence * 100)}%` : "Not supplied"}</dd>
            </dl>
          </article>
        ))}
        <section className="ai-explanation">
          <h3>AI explanation</h3>
          <p>{explanation || "AI explanation will be provided by backend/RAG services when available."}</p>
        </section>
      </aside>
    </div>
  );
}
