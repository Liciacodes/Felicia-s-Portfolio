import React from "react";

function SectionTitle({ title, projectNumber }) {
  return (
    <h2 className="text-[40px] md:text-[64px] font-extrabold text-ink leading-none tracking-[-0.03em] mb-8 md:mb-12">
      {title.trim()}
      {projectNumber !== undefined && (
        <span className="font-normal text-sandDark"> ({projectNumber})</span>
      )}
    </h2>
  );
}

export default SectionTitle;
