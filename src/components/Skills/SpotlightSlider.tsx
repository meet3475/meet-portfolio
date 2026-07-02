"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { SkillCategory } from "@/data/portfolio";
import { skillIconMap, fallbackIcon } from "@/lib/skillIcons";

const AUTOPLAY_MS = 3200;

type FlatSkill = { name: string; group: string };

const variants = {
  enter: (direction: number) => ({
    opacity: 0,
    scale: 0.92,
    x: direction > 0 ? 48 : -48,
    filter: "blur(6px)",
  }),
  center: { opacity: 1, scale: 1, x: 0, filter: "blur(0px)" },
  exit: (direction: number) => ({
    opacity: 0,
    scale: 0.92,
    x: direction > 0 ? -48 : 48,
    filter: "blur(6px)",
  }),
};

export default function SpotlightSlider({ groups }: { groups: SkillCategory[] }) {
  const flat = useMemo<FlatSkill[]>(
    () => groups.flatMap((g) => g.items.map((item) => ({ name: item.name, group: g.group }))),
    [groups]
  );

  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const paused = useRef(false);
  const resumeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = (next: number, direction: 1 | -1) => {
    setDir(direction);
    setIndex(((next % flat.length) + flat.length) % flat.length);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current) go(index + 1, 1);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, flat.length]);

  const pauseThenResume = () => {
    paused.current = true;
    if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
    resumeTimeout.current = setTimeout(() => {
      paused.current = false;
    }, 2600);
  };

  if (flat.length === 0) return null;

  const active = flat[index];
  const { icon: Icon, color } = skillIconMap[active.name] ?? fallbackIcon;

  return (
    <div
      className="relative glass rounded-3xl overflow-hidden h-[340px] sm:h-[380px] select-none"
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
    >
      {/* Giant ghost wordmark bleeding off the edge — the oversized-type trick from big editorial hero sliders */}
      <div
        aria-hidden
        className="absolute -bottom-10 -right-6 sm:right-2 font-display font-bold text-[6rem] sm:text-[9rem] leading-none tracking-tight pointer-events-none whitespace-nowrap transition-colors duration-700"
        style={{ color, opacity: 0.06 }}
      >
        {active.name}
      </div>

      {/* Ambient color wash that crossfades with the active skill's brand color */}
      <div
        className="absolute inset-0 transition-colors duration-700"
        style={{ background: `radial-gradient(circle at 22% 45%, ${color}26 0%, transparent 55%)` }}
      />

      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={active.name}
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 h-full flex flex-col items-center justify-center gap-5 px-6 text-center"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            {active.group}
          </span>
          <div
            className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-3xl"
            style={{ background: `${color}1a`, boxShadow: `inset 0 0 0 1px ${color}40` }}
          >
            <Icon size={52} style={{ color }} />
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-text">
            {active.name}
          </h3>
        </motion.div>
      </AnimatePresence>

      {/* Prev / next */}
      <button
        aria-label="Previous skill"
        onClick={() => { go(index - 1, -1); pauseThenResume(); }}
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full glass flex items-center justify-center text-text hover:text-primary hover:border-primary/40 transition-colors"
      >
        <FiChevronLeft size={20} />
      </button>
      <button
        aria-label="Next skill"
        onClick={() => { go(index + 1, 1); pauseThenResume(); }}
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full glass flex items-center justify-center text-text hover:text-primary hover:border-primary/40 transition-colors"
      >
        <FiChevronRight size={20} />
      </button>

      {/* Dash pagination */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-wrap justify-center gap-1.5 max-w-[85%]">
        {flat.map((skill, i) => (
          <button
            key={skill.name}
            aria-label={`Show ${skill.name}`}
            onClick={() => { go(i, i > index ? 1 : -1); pauseThenResume(); }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-primary" : "w-2.5 bg-white/15 hover:bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
