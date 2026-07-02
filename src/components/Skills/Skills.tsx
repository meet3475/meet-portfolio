"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/data/portfolio";
import SkillsSlider from "./SkillsSlider";

export default function Skills() {
  return (
    <section id="skills" className="container-px py-28">
      <SectionHeading
        eyebrow="02 — Skills"
        title="Tools I reach for"
        description="A working set, not a checklist — everything here ships in real projects."
      />

      <SkillsSlider groups={skills} />
    </section>
  );
}
