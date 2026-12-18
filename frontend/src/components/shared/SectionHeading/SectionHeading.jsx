import React from "react";
import { motion } from "framer-motion";

const SectionHeading = ({ title }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6 }}
    className="mx-auto mb-12 max-w-3xl text-center"
  >
    {title && (
      <span className="inline-flex items-center rounded-full border border-[var(--border-color)] bg-[var(--surface-bg)] px-5 py-2 text-sm font-semibold text-[var(--brand-primary)] shadow-sm ring-1 ring-[var(--focus-ring)]">
        {title}
      </span>
    )}
  </motion.div>
);

export default SectionHeading;