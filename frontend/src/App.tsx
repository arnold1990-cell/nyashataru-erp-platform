import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { AlertsPage } from "./pages/AlertsPage";
import { ApiAccessPage } from "./pages/ApiAccessPage";
import { CountriesPage, CountryDetailPage } from "./pages/CountriesPage";
import { CrossBorderPage } from "./pages/CrossBorderPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ReportDetailPage, ReportsPage } from "./pages/ReportsPage";
import { SavedSearchesPage } from "./pages/SavedSearchesPage";
import { CheckOfferLetterPage, CheckQualificationPage, CheckScholarshipPage, VerifyInstitutionPage, VerifyProgrammePage } from "./pages/VerificationPages";

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/verify/institution" element={<VerifyInstitutionPage />} />
        <Route path="/verify/programme" element={<VerifyProgrammePage />} />
        <Route path="/verify/qualification" element={<CheckQualificationPage />} />
        <Route path="/verify/scholarship" element={<CheckScholarshipPage />} />
        <Route path="/verify/offer-letter" element={<CheckOfferLetterPage />} />
        <Route path="/cross-border" element={<CrossBorderPage />} />
        <Route path="/countries" element={<CountriesPage />} />
        <Route path="/countries/:countryCode" element={<CountryDetailPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/reports/:reportId" element={<ReportDetailPage />} />
        <Route path="/saved-searches" element={<SavedSearchesPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="/api-access" element={<ApiAccessPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
