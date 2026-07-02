"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/data/portfolio";
import SpotlightSlider from "./SpotlightSlider";
import SkillsSlider from "./SkillsSlider";

export default function Skills() {
  return (
    <section id="skills" className="container-px py-28">
      <SectionHeading
        eyebrow="02 — Skills"
        title="Tools I reach for"
        description="A working set, not a checklist — everything here ships in real projects."
      />

      <div className="mt-14">
        <SpotlightSlider groups={skills} />
      </div>

      <SkillsSlider groups={skills} />
    </section>
  );
}
