import React from "react";

// A label wider than its card is cut with "…" instead of running past the
// edge; the full text is still there on hover.
export default function TechPill({ children }) {
  return (
    <span
      title={typeof children === "string" ? children : undefined}
      className="font-mono text-[12px] lg:text-[13px] font-medium text-ink border border-sand/50 bg-sand/10 rounded-full px-3 py-1 max-w-full truncate"
    >
      {children}
    </span>
  );
}
