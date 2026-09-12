import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, Check, Eye, X } from "lucide-react";
import { Link } from "react-router-dom";
import { alertService } from "../services/alertService";

export function AlertsPage() {
  const queryClient = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["alerts"], queryFn: alertService.listAlerts });
  const markRead = useMutation({ mutationFn: alertService.markRead, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["alerts"] }) });
  const dismiss = useMutation({ mutationFn: alertService.dismiss, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["alerts"] }) });
  return (
    <div className="page-stack">
      <section className="page-heading"><h1>Alerts</h1><p>Accreditation, programme, institution, scholarship and recognition-rule updates.</p></section>
      <section className="card list-card">{data.map((alert) => <article className={!alert.read ? "unread" : ""} key={alert.id}><Bell size={20} /><div><strong>{alert.title}</strong><p>{alert.type} · {alert.detail}</p></div><button onClick={() => markRead.mutate(alert.id)}><Check size={16} /> Mark read</button><button onClick={() => dismiss.mutate(alert.id)}><X size={16} /> Dismiss</button>{alert.reportId && <Link to={`/reports/${alert.reportId}`}><Eye size={16} /> View report</Link>}</article>)}</section>
    </div>
  );
}
