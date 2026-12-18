
import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import SkillCard from "../Skills/SkillCard";

const SkillCategory = ({ category }) => {
  const [expanded, setExpanded] = useState(true);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skills = Array.isArray(category?.skills)
    ? category.skills
    : [];

  const contentId = `skill-category-${category.id}`;

  const toggle = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <section className="site-card overflow-hidden rounded-2xl">

      {/* Category Header */}
      <motion.div
        ref={ref}
        initial={{ y: 30, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        <button
          type="button"
          onClick={toggle}
          aria-expanded={expanded}
          aria-controls={contentId}
          className="flex w-full items-center justify-between gap-3 p-5 text-left transition hover:bg-gray-50 dark:hover:bg-gray-800/60"
        >
          <div className="min-w-0">

            <h3 className="flex items-center text-lg font-bold capitalize text-gray-900 dark:text-white">
              {category.name}
            </h3>

            {category.description && (
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {category.description}
              </p>
            )}

            <p className="mt-1 text-xs text-indigo-600 dark:text-indigo-400">
              {skills.length} Skills
            </p>

          </div>

          <FaChevronDown
            aria-hidden="true"
            className={`shrink-0 text-sm text-indigo-600 transition-transform duration-300 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </motion.div>

      {/* Category Skills */}
      {expanded && (
        <motion.div
          id={contentId}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="grid grid-cols-1 gap-3 border-t border-gray-100 p-4 md:grid-cols-2 lg:grid-cols-3 dark:border-gray-800">

            {skills.length > 0 ? (
              skills.map((skill) => (
                <motion.div
                  key={skill.id}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <SkillCard skill={skill} />
                </motion.div>
              ))
            ) : (
              <p className="col-span-full py-5 text-center text-sm text-gray-500 dark:text-gray-400">
                No skills available in this category.
              </p>
            )}

          </div>
        </motion.div>
      )}

    </section>
  );
};

export default SkillCategory;
