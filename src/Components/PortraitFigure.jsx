import React from "react";
import { Link } from "react-scroll";
import { useTheme } from "../context/ThemeContext";

// The portrait drawn up like a figure on an engineering sheet: centrelines,
// a graduated ring, and leader lines out to the three disciplines. The
// labels are real links into the matching part of the Work section.
const leaders = [
  {
    label: "Full-Stack",
    to: "work-software",
    path: "M318 72 L350 40 H440",
    line: "stroke-role-software",
    text: "text-role-software-deep dark:text-role-software",
    place: "right-0 bottom-[88.2%]",
  },
  {
    label: "Blockchain",
    to: "work-chain",
    path: "M318 268 L350 300 H440",
    line: "stroke-role-chain",
    text: "text-role-chain-deep dark:text-role-chain",
    place: "right-0 bottom-[11.8%]",
  },
  {
    label: "AI / ML",
    to: "work-ai",
    path: "M122 268 L90 300 H0",
    line: "stroke-role-ai",
    text: "text-role-ai-deep dark:text-role-ai",
    place: "left-0 bottom-[11.8%]",
  },
];

const PortraitFigure = () => {
  const { isDark } = useTheme();
  const ink = isDark ? "stroke-paper-100/30" : "stroke-ink-950/30";

  return (
    <div className="relative w-full max-w-[300px] sm:max-w-[420px] md:max-w-[520px] aspect-[440/340]">
      <svg viewBox="0 0 440 340" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path d="M220 4 V336" className={ink} strokeDasharray="16 4 3 4" />
        <path d="M54 170 H386" className={ink} strokeDasharray="16 4 3 4" />
        <circle cx="220" cy="170" r="138" className={ink} />
        <circle cx="220" cy="170" r="134" className={ink} strokeWidth="8" pathLength="360" strokeDasharray="0.5 4.5" />
        <path d="M122 72 L90 40 H0" className={`leader ${ink}`} pathLength="1" />
        {leaders.map((l) => (
          <path key={l.to} d={l.path} className={`leader ${l.line}`} strokeWidth="1.5" pathLength="1" />
        ))}
      </svg>

      <img
        src="/profile.webp"
        alt="Shashank Pandya"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56.8%] aspect-square rounded-full object-cover"
      />

      <span
        className={`absolute left-0 bottom-[88.2%] pb-1 font-mono text-[11px] sm:text-xs whitespace-nowrap
        ${isDark ? "text-paper-100/70" : "text-ink-900/70"}`}
      >
        open to work
      </span>
      {leaders.map((l) => (
        <Link
          key={l.to}
          to={l.to}
          href={`#${l.to}`}
          smooth
          duration={600}
          offset={-80}
          className={`absolute ${l.place} pt-3 pb-1 font-mono text-[11px] sm:text-xs whitespace-nowrap cursor-pointer
          hover:underline underline-offset-4 ${l.text}`}
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
};

export default PortraitFigure;
