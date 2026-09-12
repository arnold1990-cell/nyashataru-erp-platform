import { useEffect, useState } from "react";

const stages = [
  "Checking institution...",
  "Checking accreditation...",
  "Checking programme...",
  "Checking destination-country rules...",
  "Retrieving official evidence...",
  "Analysing recognition requirements...",
  "Preparing report...",
];

export function LoadingStages({ active }: { active: boolean }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!active) return;
    setIndex(0);
    const timer = window.setInterval(() => setIndex((current) => Math.min(current + 1, stages.length - 1)), 360);
    return () => window.clearInterval(timer);
  }, [active]);
  if (!active) return null;
  return (
    <div className="loading-stages" role="status" aria-live="polite">
      <div className="spinner" />
      <strong>{stages[index]}</strong>
      <progress value={index + 1} max={stages.length} />
      <small>Mock mode simulates progress until a backend returns real workflow status.</small>
    </div>
  );
}
