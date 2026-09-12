import { AlertTriangle, CheckCircle2, HelpCircle, ShieldAlert, ShieldCheck, ShieldQuestion } from "lucide-react";
import type { RiskStatus } from "../types/verification";

export const statusMeta: Record<RiskStatus, { label: string; className: string; icon: typeof CheckCircle2 }> = {
  LOW_RISK: { label: "Low Risk", className: "status status-success", icon: ShieldCheck },
  MEDIUM_RISK: { label: "Medium Risk", className: "status status-warning", icon: AlertTriangle },
  HIGH_RISK: { label: "High Risk", className: "status status-danger", icon: ShieldAlert },
  FORMAL_EVALUATION_REQUIRED: { label: "Formal Evaluation Required", className: "status status-warning", icon: HelpCircle },
  NEEDS_VERIFICATION: { label: "Needs Verification", className: "status status-muted", icon: ShieldQuestion },
  NOT_RECOGNISED: { label: "Not Recognised", className: "status status-danger", icon: ShieldAlert },
  LIKELY_ACCEPTABLE: { label: "Likely Acceptable", className: "status status-success", icon: ShieldCheck },
  CONFIRMED: { label: "Confirmed", className: "status status-success", icon: CheckCircle2 },
  INSUFFICIENT_EVIDENCE: { label: "Insufficient Evidence", className: "status status-muted", icon: ShieldQuestion },
  NEEDS_SOURCE_RESEARCH: { label: "Needs Source Research", className: "status status-muted", icon: ShieldQuestion },
};
