import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { CountrySelect } from "../components/forms/CountrySelect";
import { Field, SelectField } from "../components/forms/Field";
import { LoadingStages } from "../components/verification/LoadingStages";
import { useMockApi } from "../api/apiClient";
import { verificationService } from "../services/verificationService";
import type { VerificationResult } from "../types/verification";

const schema = z.object({
  countryOfQualification: z.string().min(1, "Country is required"),
  destinationCountry: z.string().min(1, "At least one destination country is required"),
  institution: z.string().min(1, "Institution is required"),
  programme: z.string().min(1, "Programme is required"),
  qualification: z.string().min(1, "Qualification is required"),
  purpose: z.string().min(1, "Purpose is required"),
  profession: z.string().optional(),
});

const comparison = [
  ["South Africa", "Formal Evaluation Required", "SAQA", "Yes", "Depends on profession", "Receiving authority may request comparability evidence"],
  ["Botswana", "Formal Evaluation Required", "BQA", "Yes", "Profession-specific", "Official authority confirmation recommended"],
  ["United Kingdom", "Check UK ENIC / regulator", "UK ENIC", "May be required", "Profession-specific", "Requirements depend on use case"],
  ["Canada", "Credential evaluation may be required", "Designated evaluators", "May be required", "Profession-specific", "Province and employer rules vary"],
  ["United States", "Evaluator requirements vary", "Credential evaluators", "May be required", "State boards vary", "Evaluator requirements are receiving-body specific"],
];

export function CrossBorderPage() {
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState("");
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });
  const isMockMode = useMockApi();

  const onSubmit = async (values: z.infer<typeof schema>) => {
    setError("");
    setSubmitted(false);
    setResult(null);
    try {
      const response = await verificationService.verifyCrossBorderRecognition(values);
      setResult(response);
      setSubmitted(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Recognition comparison failed.");
    }
  };

  return (
    <div className="page-stack">
      <section className="page-heading"><h1>Cross-Border Recognition</h1><p>Compare recognition requirements across receiving countries using API-ready response data.</p></section>
      <section className="card">
        <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <Controller name="countryOfQualification" control={control} render={({ field }) => <CountrySelect id="countryOfQualification" label="Country of Qualification" required value={field.value} onChange={field.onChange} error={errors.countryOfQualification?.message as string} />} />
          <Controller name="destinationCountry" control={control} render={({ field }) => <CountrySelect id="destinationCountry" label="Destination Country" required value={field.value} onChange={field.onChange} error={errors.destinationCountry?.message as string} />} />
          <Field label="Institution" required registration={register("institution")} error={errors.institution} />
          <Field label="Programme" required registration={register("programme")} error={errors.programme} />
          <Field label="Qualification" required registration={register("qualification")} error={errors.qualification} />
          <SelectField label="Purpose" required registration={register("purpose")} error={errors.purpose} options={["Employment", "Further Study", "Immigration", "Professional Registration", "Government Employment"]} />
          <Field label="Profession" registration={register("profession")} error={errors.profession} />
          <button className="verify-button" type="submit" disabled={isSubmitting}>Compare Recognition</button>
        </form>
        <LoadingStages active={isSubmitting} />
        {error && <p className="error-banner">{error}</p>}
      </section>
      {submitted && isMockMode && <section className="card"><h2>Recognition Comparison</h2><div className="wide-table">{comparison.map((row) => <div key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span><span>{row[2]}</span><span>{row[3]}</span><span>{row[4]}</span><button type="button">Evidence</button></div>)}</div></section>}
      {submitted && !isMockMode && result && (
        <section className="card">
          <h2>Recognition Comparison</h2>
          <div className="wide-table">
            <div>
              <strong>{result.destinationCountry || "Destination country"}</strong>
              <span>{result.overallRisk}</span>
              <span>{result.ragExplanation?.summary || "Needs Verification"}</span>
              <span>{result.rows.length ? "Evidence returned" : "No evidence returned"}</span>
              <span>Official authority confirmation recommended</span>
              <button type="button">Evidence</button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
