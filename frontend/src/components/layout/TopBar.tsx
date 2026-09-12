import { Bell, ChevronDown, Globe2 } from "lucide-react";
import { GlobalSearch } from "../common/GlobalSearch";

export function TopBar() {
  return (
    <header className="topbar">
      <GlobalSearch />
      <div className="topbar-actions">
        <button className="icon-text" type="button"><Globe2 size={18} /> EN <ChevronDown size={14} /></button>
        <button className="icon-button" type="button" aria-label="Notifications"><Bell size={19} /><span className="badge">3</span></button>
        <button className="user-chip" type="button">
          <span className="avatar">AM</span>
          <span><strong>Arnold Madamombe</strong><small>Student</small></span>
          <ChevronDown size={14} />
        </button>
      </div>
    </header>
  );
}
