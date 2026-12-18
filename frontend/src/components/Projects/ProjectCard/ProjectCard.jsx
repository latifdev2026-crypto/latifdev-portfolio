
import React from "react";
import { motion } from "framer-motion";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaCode,
  FaEye,
  FaArrowRight,
} from "react-icons/fa";
import api from "../../../services/api";

const getServerURL = () => {
  const baseURL = api.defaults.baseURL?.replace(/\/+$/, "");
  return baseURL?.replace(/\/api\/v1$/, "") || "";
};


const ProjectCard = ({ project, onOpenDetails }) => {
  const technologies = Array.isArray(project.technologies)
    ? project.technologies
    : [];
  const hasLiveDemo = Boolean(project.project_url);
  const hasGithub = Boolean(project.github_url);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="site-card group flex h-full flex-col overflow-hidden rounded-card"
    >
      {/* Project Image */}
      <button
        type="button"
        onClick={() => onOpenDetails?.(project)}
        aria-label={`View details of ${project.title}`}
        className="relative block aspect-video w-full overflow-hidden
         bg-[var(--surface-muted)] text-left"
      >
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={`${project.title} project preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform
             duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FaCode
              aria-hidden="true"
              className="text-5xl text-[var(--text-muted)]"
            />
          </div>
        )}

        {project.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-[var(--brand-primary)] px-3 py-1 text-xs font-semibold text-white">
            Featured
          </span>
        )}

        <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/45 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900">
            <FaEye aria-hidden="true" />
            View Details
          </span>
        </span>
      </button>

      {/* Project Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              {project.title}
            </h3>

            {project.category && (
  <span className="inline-flex shrink-0 rounded-full bg-[var(--brand-primary)]/10 px-3 py-1 text-xs font-semibold text-[var(--brand-primary)]">
    {project.category}
  </span>
)}
          </div>

          <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--text-secondary)]">
            {project.description || "No description available."}
          </p>

          {/* Technologies */}
          {technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <span
                  key={`${project.id}-${tech}-${index}`}
                  className="rounded-full border border-[var(--border-color)] bg-[var(--surface-muted)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Card Footer */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-color)] pt-4">
          <button
            type="button"
            onClick={() => onOpenDetails?.(project)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)] transition-colors hover:text-[var(--brand-accent)]"
          >
            View Details
            <FaArrowRight aria-hidden="true" />
          </button>

          <div className="flex items-center gap-3">
            {hasLiveDemo && (
              <a
                href={project.project_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live demo`}
                title="Live Demo"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-primary)]"
              >
                <FaExternalLinkAlt aria-hidden="true" />
              </a>
            )}

            {hasGithub && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                title="GitHub"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--brand-primary)]"
              >
                <FaGithub aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
