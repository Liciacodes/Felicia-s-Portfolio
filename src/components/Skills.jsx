import React from "react";
import SectionTitle from "./SectionTitle";
import TechPill from "./TechPill";
import { skillGroups } from "../data";

function Skills() {
  return (
    <section
      id="skills"
      className="w-full px-4 sm:px-6 lg:px-10 mt-20 md:mt-[148px] scroll-mt-24"
    >
      <div className="w-full max-w-[1200px] mx-auto">
        <SectionTitle title={"Skills"} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono font-normal text-[14px] lg:text-[15px] text-sandDark">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {group.skills.map((skill) => (
                  <TechPill key={skill}>{skill}</TechPill>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
