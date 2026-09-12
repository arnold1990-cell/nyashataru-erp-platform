import type { RiskStatus, VerificationResult } from "./verification";

export interface ReportSummary {
  id: string;
  date: string;
  institution: string;
  programme: string;
  studyCountry: string;
  destinationCountry: string;
  risk: RiskStatus;
  status: string;
}

export interface SavedSearch {
  id: string;
  name: string;
  type: string;
  query: string;
  updatedAt: string;
}

export interface AlertItem {
  id: string;
  type: string;
  title: string;
  detail: string;
  severity: "info" | "warning" | "critical";
  read: boolean;
  reportId?: string;
}

export interface FullReport extends ReportSummary {
  result: VerificationResult;
  recommendation: string;
}
