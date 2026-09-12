import type { CountryOption, CountryProfile } from "../types/country";

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

const isoCodes = [
  "AF","AL","DZ","AD","AO","AG","AR","AM","AU","AT","AZ","BS","BH","BD","BB","BY","BE","BZ","BJ","BT","BO","BA","BW","BR","BN","BG","BF","BI","KH","CM","CA","CV","CF","TD","CL","CN","CO","KM","CG","CD","CR","CI","HR","CU","CY","CZ","DK","DJ","DM","DO","EC","EG","SV","GQ","ER","EE","SZ","ET","FJ","FI","FR","GA","GM","GE","DE","GH","GR","GD","GT","GN","GW","GY","HT","HN","HU","IS","IN","ID","IR","IQ","IE","IL","IT","JM","JP","JO","KZ","KE","KI","KW","KG","LA","LV","LB","LS","LR","LY","LI","LT","LU","MG","MW","MY","MV","ML","MT","MH","MR","MU","MX","FM","MD","MC","MN","ME","MA","MZ","MM","NA","NR","NP","NL","NZ","NI","NE","NG","KP","MK","NO","OM","PK","PW","PS","PA","PG","PY","PE","PH","PL","PT","QA","RO","RU","RW","KN","LC","VC","WS","SM","ST","SA","SN","RS","SC","SL","SG","SK","SI","SB","SO","ZA","KR","SS","ES","LK","SD","SR","SE","CH","SY","TW","TJ","TZ","TH","TL","TG","TO","TT","TN","TR","TM","TV","UG","UA","AE","GB","US","UY","UZ","VU","VA","VE","VN","YE","ZM","ZW"
];

const flagFor = (code: string) =>
  code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));

export const countries: CountryOption[] = isoCodes
  .map((code) => ({ code, name: regionNames.of(code) ?? code, flag: flagFor(code) }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const countryProfiles: CountryProfile[] = [
  {
    code: "BW",
    country: "Botswana",
    ministry: "Ministry responsible for education",
    accreditationAuthority: "Botswana Qualifications Authority",
    qualificationsAuthority: "Botswana Qualifications Authority",
    institutionRegister: "National recognised institution register",
    qualificationFramework: "National Qualifications Framework",
    professionalRegulators: ["Health professions regulator", "Engineering regulator", "Legal professional bodies"],
    credentialEvaluators: ["Botswana Qualifications Authority"],
    officialSources: ["https://www.bqa.org.bw"],
  },
  {
    code: "ZA",
    country: "South Africa",
    ministry: "Department responsible for higher education",
    accreditationAuthority: "Council on Higher Education",
    qualificationsAuthority: "South African Qualifications Authority",
    institutionRegister: "Public and private higher education registers",
    qualificationFramework: "National Qualifications Framework",
    professionalRegulators: ["Professional councils", "Sector regulators"],
    credentialEvaluators: ["SAQA"],
    officialSources: ["https://www.saqa.org.za"],
  },
  {
    code: "GB",
    country: "United Kingdom",
    ministry: "Department for Education",
    accreditationAuthority: "Recognised bodies and sector regulators",
    qualificationsAuthority: "UK ENIC and qualifications regulators",
    institutionRegister: "Recognised UK degree-awarding bodies",
    qualificationFramework: "UK qualifications frameworks",
    professionalRegulators: ["Profession-specific regulators"],
    credentialEvaluators: ["UK ENIC"],
    officialSources: ["https://www.enic.org.uk"],
  },
  {
    code: "US",
    country: "United States",
    ministry: "U.S. Department of Education",
    accreditationAuthority: "Recognised accrediting agencies",
    qualificationsAuthority: "State and federal education sources",
    institutionRegister: "Database of accredited postsecondary institutions",
    qualificationFramework: "State and institutional systems",
    professionalRegulators: ["State licensing boards"],
    credentialEvaluators: ["Credential evaluators selected by receiving bodies"],
    officialSources: ["https://www.ed.gov"],
  },
  {
    code: "IN",
    country: "India",
    ministry: "Ministry responsible for education",
    accreditationAuthority: "UGC and relevant statutory bodies",
    qualificationsAuthority: "National education authorities",
    institutionRegister: "Recognised university lists",
    qualificationFramework: "National higher education frameworks",
    professionalRegulators: ["Programme-specific councils"],
    credentialEvaluators: ["Receiving-country evaluators"],
    officialSources: ["https://www.ugc.gov.in"],
  },
];
