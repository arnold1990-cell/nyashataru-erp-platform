import type { AlertItem, FullReport, ReportSummary, SavedSearch } from "../types/report";
import type { EvidenceSource } from "../types/evidence";
import type { RiskStatus, VerificationResult } from "../types/verification";

export const mockEvidence: EvidenceSource[] = [
  {
    id: "ev-bqa-1",
    authority: "Botswana Qualifications Authority",
    country: "Botswana",
    title: "Policy on Recognition of Qualifications",
    sourceUrl: "https://www.bqa.org.bw",
    documentType: "Recognition policy",
    publicationDate: "2024-04-01",
    lastChecked: "2026-09-12",
    confidence: 0.91,
    excerpt: "Foreign qualifications require verification and comparability assessment by the receiving authority.",
  },
  {
    id: "ev-whed-1",
    authority: "World Higher Education Database",
    country: "Global",
    title: "Institution listing evidence",
    sourceUrl: "https://www.whed.net",
    documentType: "Institution directory",
    lastChecked: "2026-09-12",
    confidence: 0.86,
    excerpt: "Institution directory evidence indicates the institution appears in a recognised reference source.",
  },
];

const row = (id: string, label: string, status: RiskStatus, text: string) => ({
  id,
  label,
  status,
  text,
  evidence: mockEvidence,
  aiExplanation: "The mock analysis separates official evidence from AI interpretation and should be replaced by backend/RAG output in production.",
});

export const makeMockResult = (overrides: Partial<VerificationResult> = {}): VerificationResult => ({
  id: `vr-${Date.now()}`,
  institutionName: "University of Example",
  country: "India",
  location: "New Delhi, India",
  institutionType: "Public University",
  recognitionStatus: "Recognition evidence found",
  whedStatus: "Listed in WHED",
  overallRisk: "LOW_RISK",
  programme: "Bachelor of Computer Science",
  destinationCountry: "South Africa",
  checkedAt: new Date().toISOString(),
  rows: [
    row("institution", "Institution Status", "LOW_RISK", "Recognition evidence found from official source references"),
    row("programme", "Programme Status", "LOW_RISK", "Programme-level evidence available in mock response"),
    row("level", "Qualification Level", "LOW_RISK", "Bachelor level comparability evidence found"),
    row("destination", "Destination Country Recognition", "FORMAL_EVALUATION_REQUIRED", "Formal evaluation may be required by receiving authority"),
    row("professional", "Professional Registration", "NEEDS_VERIFICATION", "Profession-specific regulator confirmation recommended"),
    row("scholarship", "Scholarship / Agent Check", "LOW_RISK", "No major scholarship or agent risk indicators in mock data"),
  ],
  ragExplanation: {
    summary: "Mock RAG summary: official evidence suggests the institution is recognised, while destination recognition may still require a formal comparability assessment.",
    sources: mockEvidence,
    limitations: ["This is mock data only.", "Final conclusions must come from authoritative backend verification."],
  },
  ...overrides,
});

export const reportSummaries: ReportSummary[] = [
  { id: "rpt-1001", date: "2026-09-12", institution: "University of Example", programme: "Bachelor of Computer Science", studyCountry: "India", destinationCountry: "South Africa", risk: "LOW_RISK", status: "Saved" },
  { id: "rpt-1002", date: "2026-09-10", institution: "Global Technical College", programme: "Diploma in Data Analytics", studyCountry: "Botswana", destinationCountry: "Canada", risk: "MEDIUM_RISK", status: "Review Needed" },
  { id: "rpt-1003", date: "2026-09-08", institution: "Example Business School", programme: "MBA", studyCountry: "United Kingdom", destinationCountry: "United States", risk: "FORMAL_EVALUATION_REQUIRED", status: "Ready" },
];

export const savedSearches: SavedSearch[] = [
  { id: "ss-1", name: "India to South Africa bachelor checks", type: "Programme", query: "India bachelor South Africa", updatedAt: "2026-09-12" },
  { id: "ss-2", name: "Scholarship agent risk review", type: "Scholarship", query: "agent scholarship payment requested", updatedAt: "2026-09-09" },
];

export const alerts: AlertItem[] = [
  { id: "al-1", type: "Recognition-rule update", title: "Destination rules updated", detail: "A receiving authority updated evidence requirements.", severity: "info", read: false, reportId: "rpt-1001" },
  { id: "al-2", type: "Scholarship warning", title: "Payment request pattern detected", detail: "Scholarship workflows should flag upfront account payments.", severity: "warning", read: false },
  { id: "al-3", type: "Institution warning", title: "Institution status needs review", detail: "A mock institution record needs updated evidence.", severity: "critical", read: true, reportId: "rpt-1002" },
];

export const fullReport = (id: string): FullReport => {
  const summary = reportSummaries.find((report) => report.id === id) || reportSummaries[0];
  return {
    ...summary,
    result: makeMockResult({ id: summary.id, institutionName: summary.institution, programme: summary.programme, destinationCountry: summary.destinationCountry }),
    recommendation: "Use this mock report as a workflow preview only. Official authority confirmation should be requested before making education, immigration, employment, or professional registration decisions.",
  };
};
