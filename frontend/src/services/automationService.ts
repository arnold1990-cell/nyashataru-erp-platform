import axios from "axios";

const webhookBase = import.meta.env.VITE_N8N_WEBHOOK_BASE_URL || "";

const postWorkflow = async <T>(path: string, payload: unknown): Promise<T> => {
  if (!webhookBase) {
    throw new Error("n8n webhook base URL is not configured. Route sensitive workflows through the backend before production use.");
  }
  const response = await axios.post<T>(`${webhookBase}${path}`, payload, { timeout: 30000 });
  return response.data;
};

export const automationService = {
  submitVerificationWorkflow: <T>(payload: unknown) => postWorkflow<T>("/webhook/verify-programme", payload),
  submitScholarshipWorkflow: <T>(payload: unknown) => postWorkflow<T>("/webhook/check-scholarship", payload),
  submitOfferLetterWorkflow: <T>(payload: unknown) => postWorkflow<T>("/webhook/check-offer-letter", payload),
  submitDocumentExtractionWorkflow: <T>(payload: unknown) => postWorkflow<T>("/webhook/verify-qualification", payload),
};
