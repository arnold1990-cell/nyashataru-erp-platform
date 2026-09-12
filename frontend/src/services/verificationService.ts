import { apiClient, useMockApi } from "../api/apiClient";
import { makeMockResult } from "./mockStore";
import type { VerificationPayload, VerificationResult, RiskStatus } from "../types/verification";
import type { EvidenceSource } from "../types/evidence";

const delay = (ms = 850) => new Promise((resolve) => window.setTimeout(resolve, ms));

const mock = async (payload: VerificationPayload, label?: string): Promise<VerificationResult> => {
  await delay();
  const values = payload instanceof FormData ? Object.fromEntries(payload.entries()) : payload;
  return makeMockResult({
    institutionName: String(values.institution || values.university || values.institutionName || "University of Example"),
    programme: String(values.programme || values.qualificationTitle || label || "Verification Request"),
    country: String(values.country || values.countryOfEducation || values.awardCountry || "India"),
    destinationCountry: String(values.destinationCountry || "South Africa"),
  });
};

interface BackendEvidence {
  id: number;
  authority: string;
  sourceTitle: string;
  sourceUrl?: string;
  ruleApplied?: string;
  dateChecked: string;
  confidence: number;
  officialSource: boolean;
}

interface BackendVerificationResult {
  id: number;
  status: RiskStatus;
  institutionName: string;
  country: string;
  destinationCountry: string;
  programme: string;
  summary: string;
  checkedAt: string;
  evidence: BackendEvidence[];
}

const toEvidenceSource = (item: BackendEvidence): EvidenceSource => ({
  id: String(item.id),
  authority: item.authority,
  country: "Official source country",
  title: item.sourceTitle,
  sourceUrl: item.sourceUrl || "",
  documentType: item.officialSource ? "Official source" : "Evidence placeholder",
  lastChecked: item.dateChecked,
  excerpt: item.ruleApplied,
  confidence: Number(item.confidence),
});

const toFrontendResult = (result: BackendVerificationResult): VerificationResult => {
  const sources = result.evidence.map(toEvidenceSource);
  return {
    id: String(result.id),
    institutionName: result.institutionName,
    country: result.country,
    location: result.country,
    institutionType: "Needs Verification",
    recognitionStatus: result.status,
    overallRisk: result.status,
    programme: result.programme,
    destinationCountry: result.destinationCountry,
    checkedAt: result.checkedAt,
    rows: result.evidence.map((item, index) => ({
      id: String(item.id),
      label: item.sourceTitle,
      status: result.status,
      text: item.ruleApplied || "Needs Verification",
      evidence: [toEvidenceSource(item)],
      aiExplanation: "This status was produced by the Java verification engine from stored rules and evidence placeholders, not by an LLM.",
    })),
    ragExplanation: {
      summary: result.summary,
      sources,
      limitations: ["RAG is not implemented yet.", "Unresearched country-pack items are intentionally marked as needing verification."],
    },
  };
};

const verificationEndpointPayload = (payload: VerificationPayload) => {
  const values = payload instanceof FormData ? Object.fromEntries(payload.entries()) : payload;
  return {
    country: values.country || values.countryOfEducation || values.awardCountry,
    destinationCountry: values.destinationCountry,
    institution: values.institution || values.university || values.institutionName,
    programme: values.programme || values.qualificationTitle || "Verification request",
    qualificationType: values.qualificationType,
    studyMode: values.studyMode || values.modeOfStudy,
    purpose: values.purpose || "Employment",
    professionalField: values.professionalField,
    awardingInstitution: values.awardingInstitution || values.awardingBody,
  };
};

const submitJson = async (_path: string, payload: VerificationPayload, label: string) => {
  if (useMockApi()) return mock(payload, label);
  const response = await apiClient.post<BackendVerificationResult>("/verifications", verificationEndpointPayload(payload));
  return toFrontendResult(response.data);
};

export const verificationService = {
  verifyInstitution: (payload: VerificationPayload) => submitJson("/verification/institution", payload, "Institution verification"),
  verifyProgramme: (payload: VerificationPayload) => submitJson("/verification/programme", payload, "Programme verification"),
  verifyScholarship: (payload: VerificationPayload) => submitJson("/verification/scholarship", payload, "Scholarship check"),
  verifyOfferLetter: (payload: VerificationPayload) => submitJson("/verification/offer-letter", payload, "Offer letter check"),
  verifyCrossBorderRecognition: (payload: VerificationPayload) => submitJson("/verification/cross-border", payload, "Cross-border recognition"),
  verifyQualification: async (payload: VerificationPayload) => {
    if (useMockApi()) return mock(payload, "Qualification check");
    const response = await apiClient.post<BackendVerificationResult>("/verifications", verificationEndpointPayload(payload));
    return toFrontendResult(response.data);
  },
};
