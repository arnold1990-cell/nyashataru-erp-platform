import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { DocumentUpload } from "../components/forms/DocumentUpload";
import { Field, SelectField } from "../components/forms/Field";
import { CountrySelect } from "../components/forms/CountrySelect";
import { LoadingStages } from "../components/verification/LoadingStages";
import { VerificationResultCard } from "../components/verification/VerificationResultCard";
import { verificationService } from "../services/verificationService";
import type { VerificationResult } from "../types/verification";

const required = (label: string) => z.string().min(1, `${label} is required`);
const url = z.string().url("Enter a valid URL").or(z.literal("")).optional();
const email = z.string().email("Enter a valid email").or(z.literal("")).optional();
const qualificationTypes = ["Certificate", "Diploma", "Advanced Diploma", "Bachelor's Degree", "Honours", "Postgraduate Diploma", "Master's Degree", "Doctorate", "Professional Qualification", "Other"];
const studyModes = ["On-campus", "Online", "Hybrid", "Distance Learning"];
const purposes = ["Employment", "Further Study", "Immigration", "Professional Registration", "Government Employment", "Scholarship", "Personal Verification"];

type FieldConfig = { name: string; label: string; kind?: "country" | "select" | "email" | "url" | "date" | "checkbox"; options?: string[]; required?: boolean };

function VerificationPage({ title, subtitle, fields, uploadLabel, submitLabel, service }: {
  title: string;
  subtitle: string;
  fields: FieldConfig[];
  uploadLabel?: string;
  submitLabel: string;
  service: (payload: Record<string, unknown> | FormData) => Promise<VerificationResult>;
}) {
  const shape = Object.fromEntries(fields.map((field) => [field.name, field.required ? required(field.label) : field.kind === "url" ? url : field.kind === "email" ? email : z.string().optional()]));
  const schema = z.object(shape);
  const [files, setFiles] = useState<File[]>([]);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState("");
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: {} });

  const onSubmit = async (values: Record<string, unknown>) => {
    setError("");
    try {
      if (files.length) {
        const data = new FormData();
        Object.entries(values).forEach(([key, value]) => data.append(key, String(value ?? "")));
        files.forEach((file) => data.append("documents", file));
        setResult(await service(data));
      } else {
        setResult(await service(values));
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Verification failed.");
    }
  };

  return (
    <div className="page-stack">
      <section className="page-heading"><h1>{title}</h1><p>{subtitle}</p></section>
      <section className="card">
        <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          {fields.map((field) => {
            const errorMessage = String(errors[field.name]?.message || "");
            if (field.kind === "country") return <Controller key={field.name} name={field.name} control={control} render={({ field: controllerField }) => <CountrySelect id={field.name} label={field.label} required={field.required} value={String(controllerField.value || "")} onChange={controllerField.onChange} error={errorMessage} />} />;
            if (field.kind === "select") return <SelectField key={field.name} label={field.label} required={field.required} registration={register(field.name)} error={errors[field.name]} options={field.options || []} />;
            if (field.kind === "checkbox") return <label key={field.name} className="checkbox-row"><input type="checkbox" {...register(field.name)} /> {field.label}</label>;
            return <Field key={field.name} label={field.label} required={field.required} type={field.kind === "email" ? "email" : field.kind === "url" ? "url" : field.kind === "date" ? "date" : "text"} registration={register(field.name)} error={errors[field.name]} />;
          })}
          {uploadLabel && <DocumentUpload label={uploadLabel} multiple onFilesChange={setFiles} />}
          <button className="verify-button" type="submit" disabled={isSubmitting}>{submitLabel}</button>
        </form>
        {error && <p className="error-banner">{error}</p>}
        <LoadingStages active={isSubmitting} />
      </section>
      {result && <VerificationResultCard result={result} />}
    </div>
  );
}

export const VerifyInstitutionPage = () => <VerificationPage title="Verify Institution" subtitle="Check official recognition, accreditation, WHED listing and current institutional status." submitLabel="Verify Institution" service={verificationService.verifyInstitution} fields={[
  { name: "institutionName", label: "Institution Name", required: true },
  { name: "country", label: "Country", kind: "country", required: true },
  { name: "city", label: "City" },
  { name: "website", label: "Institution Website", kind: "url" },
  { name: "institutionType", label: "Institution Type", kind: "select", options: ["University", "College", "Institute", "Training Provider", "Professional Body"] },
  { name: "campus", label: "Campus" },
  { name: "whedId", label: "Optional WHED ID" },
]} />;

export const VerifyProgrammePage = () => <VerificationPage title="Verify Programme" subtitle="Check programme recognition, accreditation, awarding body and destination-country requirements." submitLabel="Verify Programme" service={verificationService.verifyProgramme} fields={[
  { name: "country", label: "Country", kind: "country", required: true },
  { name: "institution", label: "Institution", required: true },
  { name: "programme", label: "Programme", required: true },
  { name: "qualificationType", label: "Qualification Type", kind: "select", options: qualificationTypes },
  { name: "campus", label: "Campus" },
  { name: "studyMode", label: "Study Mode", kind: "select", options: studyModes },
  { name: "awardingBody", label: "Awarding Body" },
  { name: "destinationCountry", label: "Destination Country", kind: "country", required: true },
  { name: "purpose", label: "Purpose", kind: "select", options: purposes, required: true },
]} />;

export const CheckQualificationPage = () => <VerificationPage title="Check Qualification" subtitle="Upload certificate/transcript evidence and prepare a multipart verification request." uploadLabel="Certificate / Transcript" submitLabel="Check Qualification" service={verificationService.verifyQualification} fields={[
  { name: "awardCountry", label: "Country where qualification was awarded", kind: "country", required: true },
  { name: "institution", label: "Institution", required: true },
  { name: "qualificationTitle", label: "Qualification title", required: true },
  { name: "qualificationLevel", label: "Qualification level", kind: "select", options: qualificationTypes },
  { name: "yearAwarded", label: "Year awarded" },
  { name: "modeOfStudy", label: "Mode of study", kind: "select", options: studyModes },
  { name: "destinationCountry", label: "Destination country", kind: "country", required: true },
  { name: "purpose", label: "Purpose", kind: "select", options: purposes, required: true },
]} />;

export const CheckScholarshipPage = () => <VerificationPage title="Check Scholarship" subtitle="Review provider status, domain consistency, payment risk, agent risk and fraud indicators." uploadLabel="Upload scholarship letter, email screenshot or offer document" submitLabel="Check Scholarship" service={verificationService.verifyScholarship} fields={[
  { name: "scholarshipName", label: "Scholarship Name", required: true },
  { name: "provider", label: "Provider", required: true },
  { name: "university", label: "University" },
  { name: "country", label: "Country", kind: "country", required: true },
  { name: "website", label: "Website", kind: "url" },
  { name: "agentName", label: "Agent Name" },
  { name: "amount", label: "Amount" },
  { name: "contactEmail", label: "Contact Email", kind: "email" },
  { name: "paymentRequested", label: "Payment Requested?", kind: "checkbox" },
  { name: "paymentAccountType", label: "Payment Account Type", kind: "select", options: ["University account", "Government account", "Personal account", "Agent account", "Unknown"] },
]} />;

export const CheckOfferLetterPage = () => <VerificationPage title="Check Offer Letter" subtitle="Upload offer evidence and prepare extraction of programme, fees, dates, bank details and agent information." uploadLabel="PDF or image offer letter" submitLabel="Check Offer Letter" service={verificationService.verifyOfferLetter} fields={[
  { name: "university", label: "University", required: true },
  { name: "programme", label: "Programme", required: true },
  { name: "applicantName", label: "Applicant Name", required: true },
  { name: "country", label: "Country", kind: "country", required: true },
  { name: "agent", label: "Agent" },
  { name: "emailAddress", label: "Email Address", kind: "email" },
]} />;
