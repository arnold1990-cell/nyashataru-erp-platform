import type { EvidenceSource, RagExplanation } from "./evidence";

export type RiskStatus =
  | "LOW_RISK"
  | "MEDIUM_RISK"
  | "HIGH_RISK"
  | "FORMAL_EVALUATION_REQUIRED"
  | "NEEDS_VERIFICATION"
  | "NOT_RECOGNISED"
  | "LIKELY_ACCEPTABLE"
  | "CONFIRMED"
  | "INSUFFICIENT_EVIDENCE"
  | "NEEDS_SOURCE_RESEARCH";

export interface VerificationRow {
  id: string;
  label: string;
  status: RiskStatus;
  text: string;
  evidence: EvidenceSource[];
  aiExplanation?: string;
}

export interface VerificationResult {
  id: string;
  institutionName: string;
  country: string;
  location: string;
  institutionType: string;
  recognitionStatus: string;
  whedStatus?: string;
  overallRisk: RiskStatus;
  programme?: string;
  destinationCountry?: string;
  rows: VerificationRow[];
  ragExplanation: RagExplanation;
  checkedAt: string;
}

export interface VerificationProgress {
  stage: string;
  percent: number;
}

export type VerificationPayload = Record<string, unknown> | FormData;
