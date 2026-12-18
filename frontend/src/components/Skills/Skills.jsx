
import React from "react";
import { FaCode } from "react-icons/fa";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import SkillCategory from "../SkillCategory/SkillCategory";
import Tools from "../Tools/Tools";
import useSkills from "../../hooks/useSkills";

const Skills = () => {
  const {
    skills,
    loading,
    error,
    retry,
  } = useSkills();

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="skills"
      className="site-section site-section--muted scroll-mt-24"
    >
      <div className="site-container">

        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ y: 50, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-xl text-center sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-semibold text-indigo-600 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <FaCode />
            My Expertise
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl dark:text-white">
            Technical{" "}
            <span className="text-indigo-600">Skills</span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-600 sm:text-base dark:text-gray-400">
            Technologies and tools I work with to build modern,
            responsive, and user-friendly web applications.
          </p>
        </motion.div>

        {/* Skills Content */}
        <div className="space-y-6">

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {[1, 2].map((item) => (
                <div
                  key={item}
                  className="h-48 animate-pulse rounded-2xl bg-gray-200
                   dark:bg-gray-800"
                />
              ))}
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/30">
              <p className="text-sm text-red-600 dark:text-red-400">
                {error}
              </p>

              <button
                type="button"
                onClick={retry}
                className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && skills.length === 0 && (
            <p className="rounded-2xl bg-white p-6 text-center text-gray-500 dark:bg-gray-900 dark:text-gray-400">
              No skills available at the moment.
            </p>
          )}

          {/* Skills Categories */}
          {!loading && !error && skills.length > 0 && (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {skills.map((category) => (
                <SkillCategory
                  key={category.id}
                  category={category}
                />
              ))}
            </div>
          )}

          {/* Tools */}
          <Tools />

        </div>
      </div>
    </section>
  );
};

export default Skills;
