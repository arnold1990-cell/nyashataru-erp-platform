import { apiClient, useMockApi } from "../api/apiClient";
import { countries, countryProfiles } from "../data/countries";
import type { CountryOption, CountryProfile } from "../types/country";

export const countryService = {
  listCountries: async (): Promise<CountryOption[]> => {
    if (useMockApi()) return countries;
    const response = await apiClient.get<CountryOption[]>("/countries");
    return response.data;
  },
  getCountry: async (code: string): Promise<CountryProfile> => {
    if (useMockApi()) {
      const profile = countryProfiles.find((item) => item.code.toLowerCase() === code.toLowerCase());
      if (profile) return profile;
      const option = countries.find((item) => item.code.toLowerCase() === code.toLowerCase());
      return {
        code: option?.code || code.toUpperCase(),
        country: option?.name || code.toUpperCase(),
        ministry: "Official education ministry",
        accreditationAuthority: "National accreditation authority",
        qualificationsAuthority: "National qualifications authority",
        institutionRegister: "Official institution register",
        qualificationFramework: "National qualification framework",
        professionalRegulators: ["Profession-specific regulators"],
        credentialEvaluators: ["Receiving-country evaluators"],
        officialSources: [],
      };
    }
    const response = await apiClient.get<CountryProfile>(`/countries/${code}`);
    return response.data;
  },
  searchCountries: async (query: string) => {
    const lower = query.toLowerCase();
    return countries.filter((country) => `${country.name} ${country.code}`.toLowerCase().includes(lower)).slice(0, 20);
  },
};
