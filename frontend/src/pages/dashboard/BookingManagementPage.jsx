import { useEffect, useState } from "react";
import api from "../../api/apiClient";
import GlassCard from "../../components/GlassCard";

export default function BookingManagementPage() {
  const [bookings, setBookings] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/bookings");
      setBookings(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to load bookings.");
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const action = async (id, type) => {
    try {
      if (type === "confirm") await api.post(`/bookings/${id}/confirm`, { createClientDraft: true });
      if (type === "cancel") await api.post(`/bookings/${id}/cancel`);
      if (type === "lead") await api.post(`/bookings/${id}/convert`, { createClient: false, leadSource: "OTHER" });
      if (type === "client") await api.post(`/bookings/${id}/convert`, { createClient: true, leadSource: "OTHER" });
      if (type === "task") {
        await api.post("/tasks", {
          title: `Follow-up booking #${id}`,
          description: "Manual task from booking",
          assigneeName: "Consulting Team",
          priority: "MEDIUM",
          status: "TO_DO",
          booking: { id },
        });
      }
      await load();
    } catch (e) {
      setError(e?.response?.data?.message || "Booking action failed.");
    }
  };

  return (
    <GlassCard>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-semibold">Bookings</h3>
        <button className="soft-pill rounded-xl px-3 py-2" onClick={load}>Refresh</button>
      </div>
      {loading ? <p className="text-sm text-[#0F4C97]">Loading bookings...</p> : null}
      {error ? <p className="mb-3 text-sm text-rose-500">{error}</p> : null}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/70 text-[#0F4C97]">
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Business</th>
              <th className="px-3 py-2">Service</th>
              <th className="px-3 py-2">Date</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr><td colSpan="6" className="px-3 py-6 text-center text-[#0F4C97]">No bookings yet.</td></tr>
            ) : null}
            {bookings.map((b) => (
              <tr key={b.id} className="border-b border-white/60">
                <td className="px-3 py-2"><button className="underline" onClick={() => setSelected(b)}>{b.fullName}</button></td>
                <td className="px-3 py-2">{b.businessName}</td>
                <td className="px-3 py-2">{b.serviceNeeded}</td>
                <td className="px-3 py-2">{b.preferredDate} {b.preferredTime || ""}</td>
                <td className="px-3 py-2"><span className="rounded-full bg-[#0f4c97]/10 px-2 py-1 text-xs font-semibold text-[#0f4c97]">{b.status}</span></td>
                <td className="px-3 py-2">
                  <div className="flex flex-wrap gap-2">
                    <button className="soft-pill rounded-lg px-2 py-1" onClick={() => action(b.id, "confirm")}>Confirm</button>
                    <button className="soft-pill rounded-lg px-2 py-1" onClick={() => action(b.id, "cancel")}>Cancel</button>
                    <button className="soft-pill rounded-lg px-2 py-1" onClick={() => action(b.id, "lead")}>To Lead</button>
                    <button className="soft-pill rounded-lg px-2 py-1" onClick={() => action(b.id, "client")}>To Client</button>
                    <button className="soft-pill rounded-lg px-2 py-1" onClick={() => action(b.id, "task")}>Create Task</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected ? (
        <div className="mt-4 rounded-2xl border border-white/70 bg-white/70 p-4 text-sm text-[#0F4C97]">
          <h4 className="text-base font-semibold">Booking Detail #{selected.id}</h4>
          <p>Business: {selected.businessName}</p>
          <p>Email: {selected.email}</p>
          <p>Phone: {selected.phone}</p>
          <p>Industry: {selected.industry || "-"}</p>
          <p>Goals: {selected.businessGoals || "-"}</p>
          <p>Challenge: {selected.marketingChallenge || "-"}</p>
          <p>Budget: {selected.estimatedBudget || "-"}</p>
          <p>Notes: {selected.notes || "-"}</p>
        </div>
      ) : null}
    </GlassCard>
  );
}
