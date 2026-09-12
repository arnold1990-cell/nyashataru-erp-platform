import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, Eye, Share2, Trash2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { VerificationResultCard } from "../components/verification/VerificationResultCard";
import { reportService } from "../services/reportService";
import { statusMeta } from "../utils/status";

export function ReportsPage() {
  const queryClient = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["reports"], queryFn: reportService.listReports });
  const deleteMutation = useMutation({ mutationFn: reportService.deleteReport, onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reports"] }) });
  return (
    <div className="page-stack">
      <section className="page-heading"><h1>My Reports</h1><p>View, download, share or delete saved verification reports.</p></section>
      <section className="card">
        <div className="report-table">
          <div className="table-head"><span>Date</span><span>Institution / Programme</span><span>Study Country</span><span>Destination</span><span>Risk</span><span>Status</span><span>Action</span></div>
          {data.map((report) => <div key={report.id}><span>{report.date}</span><strong>{report.institution}<small>{report.programme}</small></strong><span>{report.studyCountry}</span><span>{report.destinationCountry}</span><span className={statusMeta[report.risk].className}>{statusMeta[report.risk].label}</span><span>{report.status}</span><span className="row-actions"><Link to={`/reports/${report.id}`}><Eye size={16} /></Link><button><Download size={16} /></button><button onClick={() => navigator.clipboard?.writeText(report.id)}><Share2 size={16} /></button><button onClick={() => deleteMutation.mutate(report.id)}><Trash2 size={16} /></button></span></div>)}
        </div>
      </section>
    </div>
  );
}

export function ReportDetailPage() {
  const { reportId = "rpt-1001" } = useParams();
  const { data } = useQuery({ queryKey: ["report", reportId], queryFn: () => reportService.getReport(reportId) });
  if (!data) return <section className="card">Loading report...</section>;
  return (
    <div className="page-stack">
      <section className="page-heading"><h1>Verification Report</h1><p>{data.institution} · {data.programme}</p><div className="action-row"><button>Download PDF</button><button onClick={() => navigator.clipboard?.writeText(data.id)}>Share</button><button>Save</button><button onClick={() => window.print()}>Print</button></div></section>
      <VerificationResultCard result={data.result} />
      <section className="card detail-grid">
        <p><strong>Verification Summary</strong><span>{data.status}</span></p>
        <p><strong>Institution</strong><span>{data.institution}</span></p>
        <p><strong>Programme</strong><span>{data.programme}</span></p>
        <p><strong>Qualification</strong><span>{data.result.programme}</span></p>
        <p><strong>Destination Country</strong><span>{data.destinationCountry}</span></p>
        <p><strong>Professional Requirements</strong><span>Profession-specific confirmation recommended where applicable.</span></p>
        <p><strong>Risk Indicators</strong><span>{statusMeta[data.risk].label}</span></p>
        <p><strong>Evidence Sources</strong><span>{data.result.ragExplanation.sources.map((source) => source.title).join(", ")}</span></p>
        <p><strong>AI Explanation</strong><span>{data.result.ragExplanation.summary}</span></p>
        <p><strong>Limitations</strong><span>{data.result.ragExplanation.limitations?.join(" ")}</span></p>
        <p><strong>Recommendation</strong><span>{data.recommendation}</span></p>
      </section>
    </div>
  );
}
