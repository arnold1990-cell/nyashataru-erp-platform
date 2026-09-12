import { apiClient, useMockApi } from "../api/apiClient";
import { fullReport, reportSummaries, savedSearches } from "./mockStore";
import type { FullReport, ReportSummary, SavedSearch } from "../types/report";
import type { VerificationResult } from "../types/verification";

let reports = [...reportSummaries];
let searches = [...savedSearches];

export const reportService = {
  listReports: async (): Promise<ReportSummary[]> => useMockApi() ? reports : (await apiClient.get<ReportSummary[]>("/reports")).data,
  getReport: async (id: string): Promise<FullReport> => useMockApi() ? fullReport(id) : (await apiClient.get<FullReport>(`/reports/${id}`)).data,
  saveReport: async (result: VerificationResult): Promise<ReportSummary> => {
    const report = {
      id: result.id,
      date: new Date().toISOString().slice(0, 10),
      institution: result.institutionName,
      programme: result.programme || "Verification",
      studyCountry: result.country,
      destinationCountry: result.destinationCountry || "Not selected",
      risk: result.overallRisk,
      status: "Saved",
    };
    if (useMockApi()) {
      reports = [report, ...reports.filter((item) => item.id !== report.id)];
      return report;
    }
    return (await apiClient.post<ReportSummary>("/reports", result)).data;
  },
  deleteReport: async (id: string) => {
    if (useMockApi()) {
      reports = reports.filter((report) => report.id !== id);
      return;
    }
    await apiClient.delete(`/reports/${id}`);
  },
  listSavedSearches: async (): Promise<SavedSearch[]> => searches,
  saveSearch: async (search: Omit<SavedSearch, "id" | "updatedAt">) => {
    const item = { ...search, id: `ss-${Date.now()}`, updatedAt: new Date().toISOString().slice(0, 10) };
    searches = [item, ...searches];
    return item;
  },
  renameSearch: async (id: string, name: string) => {
    searches = searches.map((item) => item.id === id ? { ...item, name } : item);
  },
  deleteSearch: async (id: string) => {
    searches = searches.filter((item) => item.id !== id);
  },
};
