export interface EvidenceSource {
  id: string;
  authority: string;
  country: string;
  title: string;
  sourceUrl: string;
  documentType: string;
  publicationDate?: string;
  effectiveDate?: string;
  lastChecked?: string;
  excerpt?: string;
  confidence?: number;
}

export interface RagExplanation {
  summary: string;
  sources: EvidenceSource[];
  limitations?: string[];
}
