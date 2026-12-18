
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FaFolder, FaArrowRight } from "react-icons/fa";

import useProjects from "../../hooks/useProjects";
import ProjectCard from "./ProjectCard/ProjectCard";
import ProjectDetailsModal from "./ProjectDetails/ProjectDetailsModal";

const Projects = () => {
  const { projects, loading, error, retry } = useProjects();

  const [activeProject, setActiveProject] = useState(null);

  // Only show published projects
  const publishedProjects = useMemo(
    () => projects.filter((project) => project.status === "published"),
    [projects]
  );

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.94,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section id="projects" className="site-section scroll-mt-24">
      <div className="site-container">
        {/* Section Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <div className="flex items-center gap-3">
              <FaFolder
                aria-hidden="true"
                className="text-3xl text-[var(--brand-primary)]"
              />

              <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)]">
                My Projects
              </h2>
            </div>

            <p className="mt-3 text-sm font-medium text-[var(--text-secondary)] sm:text-base">
              Explore my latest projects and work.
            </p>
          </div>

          {!loading && !error && publishedProjects.length > 0 && (
            <span className="mb-3 inline-flex items-center rounded-full
             bg-[var(--color-brand)]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-brand)] dark:bg-[var(--color-brand)]/15
             dark:text-[var(--color-brand-light)]">
              {publishedProjects.length}{" "}
              {publishedProjects.length === 1 ? "Project" : "Projects"}
            </span>
          )}
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="site-card animate-pulse overflow-hidden rounded-card"
              >
                <div className="aspect-video bg-[var(--surface-muted)]" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-2/3 rounded bg-[var(--surface-muted)]" />
                  <div className="h-4 w-full rounded bg-[var(--surface-muted)]" />
                  <div className="h-4 w-4/5 rounded bg-[var(--surface-muted)]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="site-card rounded-card p-8 text-center">
            <p className="font-semibold text-[var(--text-primary)]">
              Unable to load projects.
            </p>

            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {error}
            </p>

            <button
              type="button"
              onClick={retry}
              className="mt-5 rounded-control bg-[var(--brand-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--brand-accent)]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && publishedProjects.length === 0 && (
          <div className="site-card rounded-card p-10 text-center">
            <FaFolder
              aria-hidden="true"
              className="mx-auto text-4xl text-[var(--text-muted)]"
            />

            <h3 className="mt-4 font-bold text-[var(--text-primary)]">
              No Projects Found
            </h3>

            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Published projects will appear here.
            </p>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && !error && publishedProjects.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {publishedProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  onOpenDetails={setActiveProject}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Project Details Modal */}
      {activeProject && (
        <ProjectDetailsModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;
