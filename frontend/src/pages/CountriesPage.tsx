import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { countryService } from "../services/countryService";

export function CountriesPage() {
  const [query, setQuery] = useState("");
  const { data = [] } = useQuery({ queryKey: ["countries"], queryFn: countryService.listCountries });
  const filtered = data.filter((country) => `${country.name} ${country.code}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="page-stack">
      <section className="page-heading"><h1>Country Explorer</h1><p>Search official education authorities, qualification bodies, regulators and evaluator sources.</p></section>
      <section className="card">
        <label className="global-search in-card"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search country, authority or qualification body" /></label>
        <div className="country-grid">
          {filtered.slice(0, 80).map((country) => (
            <Link className="country-card" to={`/countries/${country.code}`} key={country.code}>
              <strong>{country.flag} {country.name}</strong>
              <span>{country.code}</span>
              <small>Ministry · Accreditation Authority · Qualifications Authority · Institution Register · Framework</small>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export function CountryDetailPage() {
  const { countryCode = "BW" } = useParams();
  const { data } = useQuery({ queryKey: ["country", countryCode], queryFn: () => countryService.getCountry(countryCode) });
  if (!data) return <section className="card">Loading country profile...</section>;
  return (
    <div className="page-stack">
      <section className="page-heading"><h1>{data.country}</h1><p>Official education authorities, registers, frameworks and recognition policy sources.</p></section>
      <section className="card detail-grid">
        <p><strong>Ministry</strong><span>{data.ministry}</span></p>
        <p><strong>Accreditation Authority</strong><span>{data.accreditationAuthority}</span></p>
        <p><strong>Qualifications Authority</strong><span>{data.qualificationsAuthority}</span></p>
        <p><strong>Institution Register</strong><span>{data.institutionRegister}</span></p>
        <p><strong>Qualification Framework</strong><span>{data.qualificationFramework}</span></p>
        <p><strong>Professional Regulators</strong><span>{data.professionalRegulators.join(", ")}</span></p>
        <p><strong>Credential Evaluators</strong><span>{data.credentialEvaluators.join(", ")}</span></p>
        <p><strong>Official Sources</strong><span>{data.officialSources.length ? data.officialSources.join(", ") : "To be supplied by backend source registry"}</span></p>
      </section>
    </div>
  );
}
