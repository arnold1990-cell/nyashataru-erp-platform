import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface FieldProps {
  label: string;
  required?: boolean;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  type?: string;
  placeholder?: string;
}

export function Field({ label, required, error, registration, type = "text", placeholder }: FieldProps) {
  return (
    <label className="field-label">
      <span>{label} {required && <b>*</b>}</span>
      <input type={type} placeholder={placeholder} {...registration} aria-invalid={!!error} />
      {error && <small className="field-error">{error.message}</small>}
    </label>
  );
}

interface SelectProps {
  label: string;
  required?: boolean;
  error?: FieldError;
  registration: UseFormRegisterReturn;
  options: string[];
}

export function SelectField({ label, required, error, registration, options }: SelectProps) {
  return (
    <label className="field-label">
      <span>{label} {required && <b>*</b>}</span>
      <select {...registration} aria-invalid={!!error}>
        <option value="">Select</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      {error && <small className="field-error">{error.message}</small>}
    </label>
  );
}
