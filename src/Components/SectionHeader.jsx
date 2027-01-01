import React from "react";
import { useTheme } from "../context/ThemeContext";
import { useReveal } from "../hooks/useReveal";

const SectionHeader = ({ title, note }) => {
  const { isDark } = useTheme();
  const ref = useReveal();

  return (
    <div ref={ref} className="reveal pb-10">
      {/* Title underlined like a dimension on a drawing: measured end to end */}
      <div className="inline-block">
        <h2
          className={`font-display text-3xl sm:text-5xl font-semibold tracking-tight
          ${isDark ? "text-paper-50" : "text-ink-950"}`}
        >
          {title}
        </h2>
        <div
          aria-hidden="true"
          className={`relative h-2.5 mt-3 border-x before:absolute before:inset-x-0 before:top-1/2 before:border-t
          ${isDark ? "border-accent-400/70 before:border-accent-400/70" : "border-accent-600/70 before:border-accent-600/70"}`}
        />
      </div>
      {note && (
        <p
          className={`mt-4 max-w-xl text-base leading-relaxed
          ${isDark ? "text-paper-100/60" : "text-ink-900/60"}`}
        >
          {note}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
