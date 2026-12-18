
import { motion, useReducedMotion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  Building2,
  Code2,
  RefreshCw,
} from "lucide-react";

import useExperiences from "../../hooks/useExperiences";

// Safely format MySQL DATE values without timezone shifting.
const formatDate = (dateString) => {
  if (!dateString) return null;

  const [year, month, day] = String(dateString)
    .slice(0, 10)
    .split("-")
    .map(Number);

  if (!year || !month || !day) return null;

  const date = new Date(year, month - 1, day);

  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  }).format(date);
};

// Normalize technologies received from MySQL.
const getTechnologies = (technologies) => {
  if (Array.isArray(technologies)) {
    return technologies;
  }

  if (typeof technologies === "string") {
    return technologies
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

// Handle MySQL tinyint and boolean values.
const isCurrentExperience = (value) =>
  value === true || value === 1 || value === "1";

const Experience = () => {
  const { experiences, loading, error, retry } = useExperiences();
  const shouldReduceMotion = useReducedMotion();

  const motionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 25 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: "easeOut" },
      };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="site-section site-section--muted scroll-mt-24"
    >
      <div className="site-container">

        {/* Section Header */}
        <motion.div
          {...motionProps}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span
            className="mb-3 inline-flex items-center gap-2 rounded-full
              border border-[#5840FF]/20 bg-[#5840FF]/10 px-4 py-2
              text-xs font-semibold tracking-wider text-[#5840FF]"
          >
            <BriefcaseBusiness size={15} aria-hidden="true" />
            CAREER JOURNEY
          </span>

          <h2
            id="experience-heading"
            className="text-3xl font-bold tracking-tight
              text-slate-900 dark:text-white sm:text-4xl"
          >
            Professional{" "}
            <span className="text-[#5840FF] dark:text-[#765CFF]">
              Experience
            </span>
          </h2>

          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-7
              text-slate-600 dark:text-slate-400 sm:text-base"
          >
            My professional journey and practical experience
            in frontend development.
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div
            className="mx-auto max-w-3xl space-y-5"
            role="status"
            aria-label="Loading experience"
          >
            {[1, 2].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border
                  border-slate-200 bg-white p-6
                  dark:border-slate-700 dark:bg-gray-900"
              >
                <div className="mb-4 h-5 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="mb-3 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-700" />
              </div>
            ))}

            <span className="sr-only">
              Loading experience...
            </span>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            className="mx-auto max-w-xl rounded-2xl border
              border-red-200 bg-red-50 p-6 text-center
              dark:border-red-900/50 dark:bg-red-950/20"
            role="alert"
          >
            <p className="mb-4 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-2 rounded-lg
                bg-[#5840FF] px-5 py-2.5 text-sm font-semibold
                text-white transition hover:bg-[#4932E6]
                focus-visible:outline-2 focus-visible:outline-offset-4
                focus-visible:outline-[#5840FF]"
            >
              <RefreshCw size={16} aria-hidden="true" />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && experiences.length === 0 && (
          <div
            className="mx-auto max-w-xl rounded-2xl border
              border-dashed border-slate-300 p-10 text-center
              dark:border-slate-700"
          >
            <BriefcaseBusiness
              size={32}
              className="mx-auto mb-4 text-[#5840FF]"
              aria-hidden="true"
            />

            <h3 className="font-semibold text-slate-900 dark:text-white">
              Experience information coming soon
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Professional experience will appear here.
            </p>
          </div>
        )}

        {/* Experience Timeline */}
        {!loading && !error && experiences.length > 0 && (
          <div className="mx-auto max-w-3xl">
            <div className="relative space-y-6 sm:space-y-8">

              {/* Timeline Line */}
              <div
                className="absolute bottom-8 left-[19px] top-8
                  hidden w-px bg-gradient-to-b
                  from-[#5840FF]/60 via-[#765CFF]/30
                  to-transparent sm:block"
                aria-hidden="true"
              />

              {experiences.map((exp) => {
                const technologies = getTechnologies(exp.technologies);
                const current = isCurrentExperience(exp.current);

                const startDate = formatDate(exp.start_date);
                const endDate = current
                  ? "Present"
                  : formatDate(exp.end_date);

                return (
                  <motion.article
                    key={exp.id}
                    {...motionProps}
                    className="group relative sm:pl-14"
                  >
                    {/* Timeline Point */}
                    <div
                      className="absolute left-[12px] top-7 z-10
                        hidden h-4 w-4 rounded-full border-[3px]
                        border-[#5840FF] bg-white
                        shadow-[0_0_0_5px_rgba(88,64,255,0.10)]
                        dark:bg-gray-950 sm:block"
                      aria-hidden="true"
                    />

                    <div
                      className="relative overflow-hidden rounded-2xl
                        border border-slate-200/80 bg-white p-5
                        shadow-sm transition-all duration-300
                        hover:-translate-y-1
                        hover:border-[#5840FF]/40
                        hover:shadow-xl hover:shadow-[#5840FF]/5
                        dark:border-slate-700 dark:bg-gray-900
                        sm:p-7"
                    >
                      {/* Top Accent */}
                      <div
                        className="absolute left-0 top-0 h-1 w-full
                          origin-left scale-x-0
                          bg-gradient-to-r from-[#5840FF] to-[#765CFF]
                          transition-transform duration-500
                          group-hover:scale-x-100"
                        aria-hidden="true"
                      />

                      <div className="flex flex-col gap-5">

                        {/* Experience Header */}
                        <div className="flex items-start gap-4">
                          <div
                            className="flex h-12 w-12 shrink-0
                              items-center justify-center rounded-xl
                              bg-[#5840FF]/10 text-[#5840FF]
                              dark:text-[#765CFF]"
                          >
                            <Building2 size={23} aria-hidden="true" />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3
                                className="text-lg font-bold
                                  text-slate-900 dark:text-white sm:text-xl"
                              >
                                {exp.position}
                              </h3>

                              {current && (
                                <span
                                  className="rounded-full bg-emerald-500/10
                                    px-3 py-1 text-xs font-semibold
                                    text-emerald-600 dark:text-emerald-400"
                                >
                                  Current
                                </span>
                              )}
                            </div>

                            <p className="mt-1 font-medium text-[#5840FF] dark:text-[#765CFF]">
                              {exp.company}
                            </p>
                          </div>
                        </div>

                        {/* Dates */}
                        {(startDate || endDate) && (
                          <div
                            className="flex flex-wrap gap-x-5 gap-y-3
                              text-sm text-slate-500 dark:text-slate-400"
                          >
                            <span className="inline-flex items-center gap-2">
                              <CalendarDays
                                size={16}
                                className="text-[#5840FF]"
                                aria-hidden="true"
                              />

                              {startDate || "Date not specified"}

                              {endDate && ` – ${endDate}`}
                            </span>
                          </div>
                        )}

                        {/* Description */}
                        {exp.description && (
                          <p
                            className="text-sm leading-7
                              text-slate-600 dark:text-slate-400 sm:text-base"
                          >
                            {exp.description}
                          </p>
                        )}

                        {/* Technologies */}
                        {technologies.length > 0 && (
                          <div
                            className="border-t border-slate-100
                              pt-5 dark:border-slate-800"
                          >
                            <div
                              className="mb-3 flex items-center gap-2
                                text-xs font-semibold uppercase
                                tracking-wider text-slate-500
                                dark:text-slate-400"
                            >
                              <Code2 size={15} aria-hidden="true" />
                              Technologies & Skills
                            </div>

                            <ul className="flex flex-wrap gap-2">
                              {technologies.map((tech, index) => (
                                <li
                                  key={`${exp.id}-${tech}-${index}`}
                                  className="rounded-lg border
                                    border-[#5840FF]/10 bg-[#5840FF]/5
                                    px-3 py-1.5 text-xs font-medium
                                    text-[#5840FF] dark:text-[#A394FF]"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
