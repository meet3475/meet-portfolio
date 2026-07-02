import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiJavascript,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiBootstrap,
  SiShadcnui,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiGithub,
  SiGitlab,
  SiBitbucket,
  SiVercel,
  SiHostinger,
  SiNetlify,
} from "react-icons/si";
import { TbTemplate } from "react-icons/tb";

// Brand marks that ship as solid black/white in real life get bumped to the
// theme's light text color instead of literal #000 — otherwise they'd vanish
// on this dark background.
const LIGHT = "#f0f4fc";
const GENERIC = "#7c3aed"; // platforms with no official public mark (Optimizely/Znode/CMS)

export type SkillIcon = { icon: IconType; color: string };

export const skillIconMap: Record<string, SkillIcon> = {
  "Next.js": { icon: SiNextdotjs, color: LIGHT },
  "React.js": { icon: SiReact, color: "#61DAFB" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Redux / Toolkit": { icon: SiRedux, color: "#764ABC" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Bootstrap 5": { icon: SiBootstrap, color: "#7952B3" },
  Shadcn: { icon: SiShadcnui, color: LIGHT },
  HTML: { icon: SiHtml5, color: "#E34F26" },
  "CSS / CSS3": { icon: SiCss, color: "#1572B6" },

  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  Express: { icon: SiExpress, color: LIGHT },
  Python: { icon: SiPython, color: "#3776AB" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  PostgreSQL: { icon: SiPostgresql, color: "#336791" },
  MySQL: { icon: SiMysql, color: "#4479A1" },

  "Optimizely CMS": { icon: TbTemplate, color: GENERIC },
  "Znode CMS": { icon: TbTemplate, color: GENERIC },
  CMS: { icon: TbTemplate, color: GENERIC },

  "Git / GitHub": { icon: SiGithub, color: LIGHT },
  GitLab: { icon: SiGitlab, color: "#FC6D26" },
  Bitbucket: { icon: SiBitbucket, color: "#0052CC" },
  Vercel: { icon: SiVercel, color: LIGHT },
  Hostinger: { icon: SiHostinger, color: "#673DE6" },
  Netlify: { icon: SiNetlify, color: "#00C7B7" },
};

// Kept as a quiet fallback so a future skill added to portfolio.ts without a
// matching entry above never crashes the slider — it just renders a neutral tile.
export const fallbackIcon: SkillIcon = { icon: SiGit, color: LIGHT };
