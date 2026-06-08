import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/apiClient";

export default function BookingPage() {
  const [form, setForm] = useState({ status: "REQUESTED" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      await api.post("/public/bookings", form);
      setMessage("Consultation request submitted. We will confirm your booking shortly.");
      setForm({ status: "REQUESTED" });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to submit booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 text-[#0F4C97]">
      <div className="mx-auto max-w-4xl glass-card rounded-3xl p-6 md:p-10">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Book a Consultation</h1>
            <p className="text-sm">Client Growth Command Center intake form</p>
          </div>
          <Link to="/" className="soft-pill rounded-xl px-3 py-2">Back</Link>
        </div>

        <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
          <input className="field" placeholder="Full name" required value={form.fullName || ""} onChange={(e) => update("fullName", e.target.value)} />
          <input className="field" placeholder="Business name" required value={form.businessName || ""} onChange={(e) => update("businessName", e.target.value)} />
          <input className="field" placeholder="Email" type="email" required value={form.email || ""} onChange={(e) => update("email", e.target.value)} />
          <input className="field" placeholder="Phone/WhatsApp" required value={form.phone || ""} onChange={(e) => update("phone", e.target.value)} />
          <input className="field" placeholder="Industry" value={form.industry || ""} onChange={(e) => update("industry", e.target.value)} />
          <input className="field" placeholder="Service needed" value={form.serviceNeeded || ""} onChange={(e) => update("serviceNeeded", e.target.value)} />
          <input className="field" type="date" value={form.preferredDate || ""} onChange={(e) => update("preferredDate", e.target.value)} />
          <input className="field" type="time" value={form.preferredTime || ""} onChange={(e) => update("preferredTime", e.target.value)} />
          <textarea className="field md:col-span-2" rows="3" placeholder="Business goals" value={form.businessGoals || ""} onChange={(e) => update("businessGoals", e.target.value)} />
          <textarea className="field md:col-span-2" rows="3" placeholder="Current marketing challenge" value={form.marketingChallenge || ""} onChange={(e) => update("marketingChallenge", e.target.value)} />
          <input className="field" placeholder="Estimated budget" value={form.estimatedBudget || ""} onChange={(e) => update("estimatedBudget", e.target.value)} />
          <textarea className="field md:col-span-2" rows="3" placeholder="Notes" value={form.notes || ""} onChange={(e) => update("notes", e.target.value)} />
          <button className="neon-btn md:col-span-2" disabled={loading}>{loading ? "Submitting..." : "Submit Booking"}</button>
        </form>

        {message ? <p className="mt-3 text-sm text-emerald-600">{message}</p> : null}
        {error ? <p className="mt-3 text-sm text-rose-500">{error}</p> : null}
      </div>
    </div>
  );
}
