"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";
import type { SkillCategory } from "@/data/portfolio";
import { skillIconMap, fallbackIcon } from "@/lib/skillIcons";

const REPEATS = 3; // enough copies that a full container-width can never show empty track

function SkillPill({ name }: { name: string }) {
  const { icon: Icon, color } = skillIconMap[name] ?? fallbackIcon;
  return (
    <div
      className="group relative flex items-center gap-3 shrink-0 select-none glass rounded-2xl px-5 py-4 transition-transform duration-300 ease-out hover:-translate-y-1"
    >
      <div
        className="relative flex items-center justify-center w-10 h-10 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ background: `${color}1a`, boxShadow: `inset 0 0 0 1px ${color}40` }}
      >
        <Icon size={22} style={{ color }} />
        <div
          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300 -z-10"
          style={{ background: color }}
        />
      </div>
      <span className="font-display text-sm font-medium text-text whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

function SkillTrack({
  items,
  direction = 1,
  speed = 34,
}: {
  items: { name: string; tag: string }[];
  direction?: 1 | -1;
  speed?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const setWidthRef = useRef(0);
  const [ready, setReady] = useState(false);

  const hovering = useRef(false);
  const dragging = useRef(false);
  const resumeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [interacting, setInteracting] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const measure = () => {
      setWidthRef.current = el.scrollWidth / REPEATS;
      setReady(setWidthRef.current > 0);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items]);

  useAnimationFrame((_, delta) => {
    const setWidth = setWidthRef.current;
    if (!setWidth) return;

    if (!interacting) {
      x.set(x.get() - direction * speed * (delta / 1000));
    }

    // Reposition seamlessly once we drift a full copy-width past either edge —
    // since all copies are identical this never produces a visible jump,
    // whether the motion came from autoplay or from the user's drag/inertia.
    const current = x.get();
    if (current <= -setWidth) x.set(current + setWidth);
    else if (current > 0) x.set(current - setWidth);
  });

  const clearResume = () => {
    if (resumeTimeout.current) {
      clearTimeout(resumeTimeout.current);
      resumeTimeout.current = null;
    }
  };

  const scheduleResume = () => {
    clearResume();
    resumeTimeout.current = setTimeout(() => {
      if (!dragging.current && !hovering.current) setInteracting(false);
    }, 700);
  };

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => {
        hovering.current = true;
        clearResume();
        setInteracting(true);
      }}
      onMouseLeave={() => {
        hovering.current = false;
        if (!dragging.current) scheduleResume();
      }}
    >
      <motion.div
        ref={trackRef}
        className="flex gap-4 w-max cursor-grab active:cursor-grabbing"
        style={{ x, opacity: ready ? 1 : 0 }}
        drag="x"
        dragMomentum
        onDragStart={() => {
          dragging.current = true;
          clearResume();
          setInteracting(true);
        }}
        onDragEnd={() => {
          dragging.current = false;
          scheduleResume();
        }}
      >
        {Array.from({ length: REPEATS }).flatMap((_, copy) =>
          items.map((item, i) => (
            <SkillPill key={`${copy}-${item.name}-${i}`} name={item.name} />
          ))
        )}
      </motion.div>
    </div>
  );
}

export default function SkillsSlider({ groups }: { groups: SkillCategory[] }) {
  return (
    <div className="mt-14 space-y-10">
      {groups.map((group, gi) => (
        <div key={group.group}>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              {group.group}
            </span>
            <span className="flex-1 h-px bg-border" />
          </div>
          <div className="relative">
            <div
              className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to right, var(--bg), transparent)" }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to left, var(--bg), transparent)" }}
            />
            <SkillTrack
              items={group.items}
              direction={gi % 2 === 0 ? 1 : -1}
              speed={28 + gi * 4}
            />
          </div>
        </div>
      ))}
      <p className="text-center font-mono text-[11px] uppercase tracking-widest text-muted/70">
        Drag to explore · hover to pause
      </p>
    </div>
  );
}
