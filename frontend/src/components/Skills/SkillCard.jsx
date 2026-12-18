
import React from "react";
import { motion } from "framer-motion";
import { FaCode } from "react-icons/fa";
import {
  SiHtml5,
  SiReact,
  SiNodedotjs,
} from "react-icons/si";

// Central icon registry
const skillIcons = {
  SiHtml5,
  SiReact,
  SiNodedotjs,
};

const SkillCard = ({ skill }) => {
  // Resolve icon name received from the API
  const Icon =
    typeof skill.icon === "string"
      ? skillIcons[skill.icon] || FaCode
      : FaCode;

  // Validate proficiency level
  const rawLevel = Number(skill.level);

  const level = Number.isFinite(rawLevel)
    ? Math.min(100, Math.max(0, rawLevel))
    : 0;

  const iconColor = skill.color || "var(--brand-primary)";

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="site-card group min-w-0 p-4 sm:p-5"
    >
      {/* Skill Information */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Skill Icon */}
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-control bg-[var(--surface-muted)] transition-transform duration-300 group-hover:scale-110 md:size-11"
          style={{ color: iconColor }}
          aria-hidden="true"
        >
          <Icon size={21} />
        </div>

        {/* Skill Name and Level */}
        <div className="min-w-0 flex-1">

          <h4 className="truncate text-sm font-bold text-[var(--text-primary)]">
            {skill.name}
          </h4>

          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Proficiency: {level}%
          </p>

        </div>
      </div>

      {/* Progress Bar */}
      <div
        className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]"
        role="progressbar"
        aria-label={`${skill.name} proficiency`}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
          className="h-full rounded-full"
          style={{
            background: "var(--brand-gradient)",
          }}
        />
      </div>
    </motion.article>
  );
};

export default SkillCard;
