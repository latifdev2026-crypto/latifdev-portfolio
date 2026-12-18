
import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaTimes,
  FaExternalLinkAlt,
  FaGithub,
  FaCode,
  FaFolder,
} from "react-icons/fa";

import ProjectGallery from "./ProjectGallery";

const ProjectDetailsModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative my-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-white/10 dark:bg-[#111827] dark:text-white"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur dark:border-white/10 dark:bg-[#111827]/95 sm:px-7">
              <div className="min-w-0">
                <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[var(--brand-primary)]">
                  <FaFolder />
                  <span>PROJECT DETAILS</span>
                </div>

                <h2
                  id="project-modal-title"
                  className="truncate text-lg font-bold text-slate-900 dark:text-white sm:text-xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
              >
                <FaTimes />
              </button>
            </div>

            {/* Content */}
            <div className="max-h-[calc(100vh-110px)] overflow-y-auto p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                {/* Gallery */}
                <div className="min-w-0">
                  <ProjectGallery project={project} />
                </div>

                {/* Information */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.category && (
                      <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                        {project.category}
                      </span>
                    )}

                    {project.featured && (
                      <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                        Featured Project
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-2xl font-extrabold leading-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {project.description || "No description available."}
                  </p>

                  {/* Technologies */}
                  <div className="mt-7">
                    <div className="mb-3 flex items-center gap-2">
                      <FaCode className="text-[var(--brand-primary)]" />
                      <h4 className="font-bold text-slate-900 dark:text-white">
                        Technologies Used
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {(Array.isArray(project.technologies)
                        ? project.technologies
                        : []
                      ).map((technology, index) => (
                        <span
                          key={`${technology}-${index}`}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-[#1F2937] dark:text-slate-200"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 dark:border-white/10 sm:flex-row">
                    {project.project_url && (
                      <a
                        href={project.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-accent)]"
                      >
                        <FaExternalLinkAlt />
                        Live Demo
                      </a>
                    )}

                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-white/15 dark:bg-[#1F2937] dark:text-white dark:hover:bg-slate-700"
                      >
                        <FaGithub />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetailsModal;
