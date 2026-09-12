import { zodResolver } from "@hookform/resolvers/zod";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { verificationService } from "../../services/verificationService";
import type { VerificationResult } from "../../types/verification";
import { CountrySelect } from "../forms/CountrySelect";
import { Field, SelectField } from "../forms/Field";
import { DocumentUpload } from "../forms/DocumentUpload";
import { LoadingStages } from "./LoadingStages";
import { VerificationResultCard } from "./VerificationResultCard";

const qualificationTypes = ["Certificate", "Diploma", "Advanced Diploma", "Bachelor's Degree", "Honours", "Postgraduate Diploma", "Master's Degree", "Doctorate", "Professional Qualification", "Other"];
const studyModes = ["On-campus", "Online", "Hybrid", "Distance Learning"];
const purposes = ["Employment", "Further Study", "Immigration", "Professional Registration", "Government Employment", "Scholarship", "Personal Verification"];

const baseSchema = z.object({
  country: z.string().min(1, "Country is required"),
  institution: z.string().min(2, "Institution is required"),
  programme: z.string().min(2, "Programme is required"),
  qualificationType: z.string().optional(),
  studyMode: z.string().optional(),
  destinationCountry: z.string().min(1, "Destination country is required"),
  purpose: z.string().min(1, "Purpose is required"),
  campus: z.string().optional(),
  awardingInstitution: z.string().optional(),
  studyStartDate: z.string().optional(),
  studyEndDate: z.string().optional(),
  deliveryLocation: z.string().optional(),
  professionalField: z.string().optional(),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof baseSchema>;
type TabKey = "programme" | "qualification" | "scholarship" | "crossborder";

const tabs: { key: TabKey; label: string }[] = [
  { key: "programme", label: "University & Programme" },
  { key: "qualification", label: "Qualification" },
  { key: "scholarship", label: "Scholarship / Offer Letter" },
  { key: "crossborder", label: "Cross-Border Recognition" },
];

export function VerificationWorkspace() {
  const [active, setActive] = useState<TabKey>("programme");
  const [advanced, setAdvanced] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(baseSchema),
    defaultValues: { country: "India", destinationCountry: "South Africa", qualificationType: "Bachelor's Degree", studyMode: "On-campus", purpose: "Employment" },
  });

  const onSubmit = async (values: FormValues) => {
    setError("");
    try {
      const submitters = {
        programme: verificationService.verifyProgramme,
        qualification: verificationService.verifyQualification,
        scholarship: verificationService.verifyScholarship,
        crossborder: verificationService.verifyCrossBorderRecognition,
      };
      setResult(await submitters[active]({ ...values, files: files.map((file) => file.name) }));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Verification failed.");
    }
  };

  return (
    <section className="card verification-workspace">
      <header className="section-heading">
        <Search size={27} />
        <h2>Verify Before You Study</h2>
      </header>
      <div className="tab-list" role="tablist">
        {tabs.map((tab) => <button key={tab.key} className={active === tab.key ? "active" : ""} type="button" role="tab" onClick={() => setActive(tab.key)}>{tab.label}</button>)}
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="form-grid">
        <Controller name="country" control={control} render={({ field }) => <CountrySelect id="country" label="Country of Education" required value={field.value} onChange={field.onChange} error={errors.country?.message} />} />
        <Field label="University" required registration={register("institution")} error={errors.institution} placeholder="Select or type university name" />
        <Field label={active === "qualification" ? "Qualification title" : "Programme"} required registration={register("programme")} error={errors.programme} placeholder="Select or type programme name" />
        <SelectField label="Qualification Type" registration={register("qualificationType")} error={errors.qualificationType} options={qualificationTypes} />
        <SelectField label="Study Mode" registration={register("studyMode")} error={errors.studyMode} options={studyModes} />
        <Controller name="destinationCountry" control={control} render={({ field }) => <CountrySelect id="destinationCountry" label="Destination Country" required value={field.value} onChange={field.onChange} error={errors.destinationCountry?.message} />} />
        <SelectField label="Purpose" required registration={register("purpose")} error={errors.purpose} options={purposes} />
        {(active === "qualification" || active === "scholarship") && <DocumentUpload label={active === "qualification" ? "Upload certificate or transcript" : "Upload scholarship / offer evidence"} multiple onFilesChange={setFiles} />}
        <button className="advanced-toggle" type="button" onClick={() => setAdvanced(!advanced)}><SlidersHorizontal size={17} /> Advanced Options</button>
        {advanced && (
          <div className="advanced-panel">
            <Field label="Campus" registration={register("campus")} />
            <Field label="Awarding Institution" registration={register("awardingInstitution")} />
            <Field label="Study Start Date" type="date" registration={register("studyStartDate")} />
            <Field label="Study End Date" type="date" registration={register("studyEndDate")} />
            <Field label="Delivery Location" registration={register("deliveryLocation")} />
            <Field label="Professional Field" registration={register("professionalField")} />
            <label className="field-label wide"><span>User Notes</span><textarea {...register("notes")} rows={3} /></label>
          </div>
        )}
        <button className="verify-button" type="submit" disabled={isSubmitting}><Search size={20} /> Verify Now</button>
      </form>
      {error && <p className="error-banner">{error}</p>}
      <LoadingStages active={isSubmitting} />
      {result && <VerificationResultCard result={result} />}
    </section>
  );
}
