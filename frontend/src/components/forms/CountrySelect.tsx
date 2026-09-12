import { countries } from "../../data/countries";

interface Props {
  id: string;
  label: string;
  value?: string;
  required?: boolean;
  error?: string;
  onChange: (value: string) => void;
}

export function CountrySelect({ id, label, value, required, error, onChange }: Props) {
  const selected = countries.find((country) => country.name === value || country.code === value);
  return (
    <label className="field-label" htmlFor={id}>
      <span>{label} {required && <b>*</b>}</span>
      <select id={id} value={value || ""} onChange={(event) => onChange(event.target.value)} aria-invalid={!!error}>
        <option value="">{selected ? `${selected.flag} ${selected.name}` : "Select country"}</option>
        {countries.map((country) => <option key={country.code} value={country.name}>{country.flag} {country.name} ({country.code})</option>)}
      </select>
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}
