import { Brain, Globe2, ShieldCheck, Zap } from "lucide-react";
import { BenefitStrip, KeyInformation, RecentVerifications, RecognitionTable, ResourceCard, SubscribeCard, WhyVerifyCard } from "../components/common/DashboardCards";
import { VerificationWorkspace } from "../components/verification/VerificationWorkspace";

export function DashboardPage() {
  return (
    <div className="dashboard-grid">
      <section className="hero-card">
        <div>
          <h1>Make Informed Education Decisions Anywhere in the World</h1>
          <p>Verify universities, programmes, qualifications and scholarships using official sources and AI.</p>
          <BenefitStrip />
        </div>
      </section>
      <div className="dashboard-main">
        <VerificationWorkspace />
        <RecentVerifications />
        <ResourceCard />
        <SubscribeCard />
      </div>
      <aside className="dashboard-side">
        <WhyVerifyCard />
        <RecognitionTable />
        <KeyInformation />
      </aside>
    </div>
  );
}
