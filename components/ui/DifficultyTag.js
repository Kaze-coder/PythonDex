import React from "react";
import { useSelector, selectColorMode } from "../../store/AppStoreContext";

export default function DifficultyTag({ level, darkOnly = false }) {
  const colorMode = useSelector(selectColorMode) || "dark";
  const resolvedMode = darkOnly ? "dark" : colorMode;
  const activeColor = resolvedMode === "dark" ? "#CBD5E1" : "#475569";

  const getFillColor = (bar) => (level >= bar ? activeColor : "#64748B");
  const getFillOpacity = (bar) => (level >= bar ? "1" : "0.5");

  const label =
    level === 3
      ? "ADVANCED"
      : level === 2
      ? "INTERMEDIATE"
      : level === 1
      ? "BEGINNER"
      : "NOVICE";

  return (
    <div className="diff-tag">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="19" viewBox="0 0 18 19" fill="none">
        <rect width="3" height="3" transform="matrix(1 0 0 -1 3 14)" fill={getFillColor(1)} fillOpacity={getFillOpacity(1)} />
        <rect width="3" height="6" transform="matrix(1 0 0 -1 7.5 14)" fill={getFillColor(2)} fillOpacity={getFillOpacity(2)} />
        <rect width="3" height="9" transform="matrix(1 0 0 -1 12 14)" fill={getFillColor(3)} fillOpacity={getFillOpacity(3)} />
      </svg>
      <p>{label}</p>
    </div>
  );
}
