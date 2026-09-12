import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Play, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import { reportService } from "../services/reportService";

export function SavedSearchesPage() {
  const [name, setName] = useState("");
  const [query, setQuery] = useState("");
  const queryClient = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["saved-searches"], queryFn: reportService.listSavedSearches });
  const saveMutation = useMutation({ mutationFn: reportService.saveSearch, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["saved-searches"] }) });
  const deleteMutation = useMutation({ mutationFn: reportService.deleteSearch, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["saved-searches"] }) });
  return (
    <div className="page-stack">
      <section className="page-heading"><h1>Saved Searches</h1><p>Save institution searches, programme searches and country comparisons.</p></section>
      <section className="card inline-form"><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Search name" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search query" /><button onClick={() => { saveMutation.mutate({ name, query, type: "Custom" }); setName(""); setQuery(""); }}><Save size={17} /> Save Search</button></section>
      <section className="card list-card">{data.map((item) => <article key={item.id}><div><strong>{item.name}</strong><p>{item.type} · {item.query} · {item.updatedAt}</p></div><button onClick={() => alert(`Running search: ${item.query}`)}><Play size={16} /> Run Again</button><button onClick={() => { const next = prompt("Rename search", item.name); if (next) reportService.renameSearch(item.id, next).then(() => queryClient.invalidateQueries({ queryKey: ["saved-searches"] })); }}>Rename</button><button onClick={() => deleteMutation.mutate(item.id)}><Trash2 size={16} /> Delete</button></article>)}</section>
    </div>
  );
}
