
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Star } from "lucide-react";

import useStatistics from "../../../hooks/useStatistics";

const ExperienceCard = () => {
  const shouldReduceMotion = useReducedMotion();

  const { statistics, loading, error } = useStatistics();

  if (loading) {
    return (
      <div
        role="status"
        className="
          absolute -bottom-20 left-1/2 z-20
          w-[calc(100vw-2rem)] max-w-[370px]
          -translate-x-1/2
          rounded-2xl border border-[var(--border-color)]
          bg-[var(--surface-bg)]/95 p-5
          text-center text-sm text-[var(--text-muted)]
          shadow-xl shadow-brand/10 backdrop-blur-xl
          sm:max-w-[430px]
          lg:-bottom-16 lg:left-0 lg:w-[430px]
          lg:-translate-x-12
        "
      >
        Loading statistics...
      </div>
    );
  }

  if (error || !statistics) {
    return null;
  }

  const stats = [
    {
      id: "published",
      value: statistics.publishedProjects ?? 0,
      label: "Published Projects",
      icon: Code2,
    },
    {
      id: "featured",
      value: statistics.featuredProjects ?? 0,
      label: "Featured Projects",
      icon: Star,
    },
  ];

  return (
    <motion.div
      initial={{
        opacity: shouldReduceMotion ? 1 : 0,
        y: shouldReduceMotion ? 0 : 35,
      }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: shouldReduceMotion ? 0 : 0.35,
        ease: "easeOut",
      }}
      className="
        absolute -bottom-20 left-1/2 z-20
        w-[calc(100vw-2rem)]
        max-w-[370px]
        -translate-x-1/2
        rounded-2xl
        border border-[var(--border-color)]
        bg-[var(--surface-bg)]/95
        p-3
        shadow-xl shadow-brand/10
        backdrop-blur-xl
        sm:max-w-[430px]
        sm:p-4
        lg:-bottom-16 lg:left-0
        lg:w-[430px]
        lg:-translate-x-12
      "
    >
      <div
        className="
          grid grid-cols-2
          divide-x divide-[var(--border-color)]
          rtl:divide-x-reverse
        "
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.id}
              className="
                flex min-w-0 flex-col
                items-center justify-center
                gap-2 px-2
                text-center
                sm:px-3
              "
            >
              <Icon
                size={23}
                strokeWidth={1.8}
                className="text-brand"
                aria-hidden="true"
              />

              <span
                className="
                  text-xl font-extrabold
                  tracking-tight text-brand
                  sm:text-2xl
                "
              >
                {stat.value}
              </span>

              <span
                className="
                  text-[10px] font-medium
                  leading-4
                  text-[var(--text-muted)]
                  sm:text-xs
                "
              >
                {stat.label}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ExperienceCard;
