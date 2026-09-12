import { apiClient, useMockApi } from "../api/apiClient";
import { countries } from "../data/countries";

export interface SearchResult {
  id: string;
  type: "University" | "Programme" | "Country" | "Authority";
  title: string;
  subtitle: string;
  path: string;
}

export const searchService = {
  search: async (query: string): Promise<SearchResult[]> => {
    if (!query.trim()) return [];
    if (!useMockApi()) {
      const response = await apiClient.get<SearchResult[]>("/search", { params: { q: query } });
      return response.data;
    }
    const countryMatches = countries
      .filter((country) => country.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 4)
      .map((country) => ({ id: country.code, type: "Country" as const, title: country.name, subtitle: `Country profile (${country.code})`, path: `/countries/${country.code}` }));
    const baseResults: SearchResult[] = [
      { id: "u-example", type: "University", title: "University of Example", subtitle: "Mock institution result", path: "/verify/institution" },
      { id: "p-example", type: "Programme", title: "Bachelor of Computer Science", subtitle: "Mock programme result", path: "/verify/programme" },
      { id: "a-example", type: "Authority", title: "Qualifications Authority", subtitle: "Official source directory", path: "/countries" },
      ...countryMatches,
    ];
    return baseResults.filter((item) => `${item.title} ${item.subtitle}`.toLowerCase().includes(query.toLowerCase()) || item.type === "Country");
  },
};
