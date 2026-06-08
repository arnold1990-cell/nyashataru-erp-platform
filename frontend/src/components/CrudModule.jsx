import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import api from "../api/apiClient";
import { createClient, deleteClient, getClients, updateClient } from "../api/clientService";
import GlassCard from "./GlassCard";
import { getValue } from "../pages/dashboard/modules/moduleConfigs";

function sanitizePayload(values, transformSubmit) {
  const payload = transformSubmit ? transformSubmit({ ...values }) : { ...values };
  delete payload.clientId;
  delete payload.projectId;
  delete payload.campaignId;
  delete payload.senderId;
  delete payload.recipientId;
  delete payload.assigneeId;
  delete payload.leadId;
  delete payload.bookingId;
  delete payload.invoiceId;
  delete payload.reportId;
  delete payload.uploadedById;
  return payload;
}

function toInitialValues(config, item) {
  const values = {};
  config.fields.forEach((f) => {
    values[f.key] = item?.[f.key] ?? "";
  });
  if (item?.client?.id) values.clientId = item.client.id;
  if (item?.project?.id) values.projectId = item.project.id;
  if (item?.campaign?.id) values.campaignId = item.campaign.id;
  if (item?.sender?.id) values.senderId = item.sender.id;
  if (item?.recipient?.id) values.recipientId = item.recipient.id;
  if (item?.assignee?.id) values.assigneeId = item.assignee.id;
  if (item?.uploadedBy?.id) values.uploadedById = item.uploadedBy.id;
  return values;
}

export default function CrudModule({ config, createTrigger = 0, globalQuery = "" }) {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState(globalQuery);
  const [filterValue, setFilterValue] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formValues, setFormValues] = useState({});

  const statusColumn = config.columns.find((c) => c.key.toLowerCase().includes("status"));

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      if (config.key === "clients") {
        const data = await getClients();
        setItems(Array.isArray(data) ? data : []);
      } else {
        const { data } = await api.get(config.endpoint);
        setItems(Array.isArray(data) ? data : []);
      }
    } catch (err) {
      const backendMessage = err?.response?.data?.message;
      if (config.key === "billing") {
        setItems([]);
        setError(backendMessage || "Billing data is currently unavailable. You can still create a new retainer invoice.");
      } else {
        setError(backendMessage || `Failed to load ${config.title.toLowerCase()}.`);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [config.endpoint]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setQuery(globalQuery);
  }, [globalQuery]);

  useEffect(() => {
    if (createTrigger > 0) {
      openCreate();
    }
  }, [createTrigger]);

  const filtered = useMemo(() => {
    let list = [...items];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((row) => config.columns.some((c) => String(getValue(row, c.key)).toLowerCase().includes(q)));
    }
    if (statusColumn && filterValue !== "all") {
      list = list.filter((row) => String(getValue(row, statusColumn.key)).toLowerCase() === filterValue.toLowerCase());
    }
    return list;
  }, [items, query, filterValue, config.columns, statusColumn]);

  const statusOptions = useMemo(() => {
    if (!statusColumn) return [];
    if (config.key === "clients") return ["Active", "Pending", "Inactive"];
    return [...new Set(items.map((row) => String(getValue(row, statusColumn.key))))].filter((v) => v && v !== "-");
  }, [items, statusColumn, config.key]);

  const openCreate = () => {
    setEditing(null);
    setFormValues(toInitialValues(config, null));
    setSuccess("");
    setOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setFormValues(toInitialValues(config, item));
    setOpen(true);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = sanitizePayload(formValues, config.transformSubmit);
    if (editing) payload[config.idField] = editing[config.idField];
    try {
      if (editing) {
        if (config.key === "clients") {
          await updateClient(editing[config.idField], payload);
        } else {
          await api.put(`${config.endpoint}/${editing[config.idField]}`, payload);
        }
        setSuccess(`${config.title} record updated successfully.`);
      } else {
        if (config.key === "clients") {
          await createClient(payload);
        } else {
          await api.post(config.endpoint, payload);
        }
        setSuccess(`${config.title} record created successfully.`);
      }
      setOpen(false);
      await load();
    } catch (err) {
      setError(err?.response?.data?.message || `Failed to save ${config.title.toLowerCase()} item.`);
    }
  };

  const remove = async (row) => {
    const id = row[config.idField];
    const label = row.companyName ? `${row.name} (${row.companyName})` : row.name || `ID ${id}`;
    if (!window.confirm(`Delete ${label}? This action cannot be undone.`)) return;
    try {
      if (config.key === "clients") {
        await deleteClient(id);
      } else {
        await api.delete(`${config.endpoint}/${id}`);
      }
      setItems((prev) => prev.filter((item) => item[config.idField] !== id));
      setSuccess(`${config.title} record deleted successfully.`);
    } catch (err) {
      setError(err?.response?.data?.message || `Failed to delete ${config.title.toLowerCase()} item.`);
    }
  };

  return (
    <GlassCard>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">{config.title}</h3>
        <button className="neon-btn flex items-center gap-2" onClick={openCreate}><Plus size={16} /> New</button>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <div className="soft-pill flex items-center gap-2 rounded-xl px-3 py-2">
          <Search size={14} color="#0F4C97" />
          <input className="bg-transparent text-sm text-[#0F4C97] outline-none" placeholder={`Search ${config.title}`} value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        {statusColumn && (
          <select className="field py-2" value={filterValue} onChange={(e) => setFilterValue(e.target.value)}>
            <option value="all">All Status</option>
            {statusOptions.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        )}
      </div>

      {error && <p className="mb-3 text-sm text-rose-500">{error}</p>}
      {success && <p className="mb-3 text-sm text-emerald-600">{success}</p>}
      {loading ? <p className="text-sm text-[#0F4C97]">Loading...</p> : null}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/70 text-[#0F4C97]">
              {config.columns.map((c) => <th key={c.key} className="px-3 py-2">{c.label}</th>)}
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={config.columns.length + 1} className="px-3 py-6 text-center text-sm text-[#0F4C97]">
                  {config.key === "billing" ? "No retainers or invoices found yet. Add your first billing record." : `No ${config.title.toLowerCase()} records found.`}
                </td>
              </tr>
            ) : null}
            {filtered.map((row) => (
              <tr key={row[config.idField]} className="border-b border-white/60">
                {config.columns.map((c) => <td key={c.key} className="px-3 py-3 text-[#0F4C97]">{renderCell(c.key, row)}</td>)}
                <td className="px-3 py-3">
                  <div className="flex gap-2">
                    <button className="soft-pill rounded-lg p-2" onClick={() => openEdit(row)}><Pencil size={14} color="#0F4C97" /></button>
                    <button className="rounded-lg border border-rose-200 bg-white/65 p-2 text-rose-500" onClick={() => remove(row)}><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/35 backdrop-blur-sm px-4">
          <form onSubmit={onSubmit} className="glass-card max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between"><h4 className="text-lg font-semibold text-[#0F4C97]">{editing ? "Edit" : "Create"} {config.title}</h4><button type="button" className="soft-pill rounded-lg px-3 py-1" onClick={() => setOpen(false)}>Close</button></div>
            <div className="grid gap-3 md:grid-cols-2">
              {config.fields.map((field) => (
                <label className={`text-sm ${field.type === "textarea" ? "md:col-span-2" : ""}`} key={field.key}>
                  <span className="mb-1 block text-[#0F4C97]">{field.label}</span>
                  {field.type === "textarea" ? (
                    <textarea className="field w-full" rows="4" value={formValues[field.key] ?? ""} onChange={(e) => setFormValues((p) => ({ ...p, [field.key]: e.target.value }))} />
                  ) : (
                    <input className="field w-full" type={field.type || "text"} required={field.required} value={formValues[field.key] ?? ""} onChange={(e) => setFormValues((p) => ({ ...p, [field.key]: e.target.value }))} />
                  )}
                </label>
              ))}
            </div>
            <button className="neon-btn mt-4" type="submit">{editing ? "Save Changes" : "Create"}</button>
          </form>
        </div>
      )}
    </GlassCard>
  );
}
  const renderCell = (columnKey, row) => {
    const value = String(getValue(row, columnKey));
    if (columnKey.toLowerCase().includes("status")) {
      return <span className="rounded-full bg-[#0f4c97]/10 px-2 py-1 text-xs font-semibold text-[#0f4c97]">{value}</span>;
    }
    return value;
  };
