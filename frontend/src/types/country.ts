export interface CountryOption {
  code: string;
  name: string;
  flag: string;
}

export interface CountryProfile {
  code: string;
  country: string;
  ministry: string;
  accreditationAuthority: string;
  qualificationsAuthority: string;
  institutionRegister: string;
  qualificationFramework: string;
  professionalRegulators: string[];
  credentialEvaluators: string[];
  officialSources: string[];
}
