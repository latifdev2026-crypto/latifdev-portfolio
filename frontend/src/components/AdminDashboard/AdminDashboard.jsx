
import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FolderKanban,
  CheckCircle2,
  Star,
  FileText,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  RefreshCw,
  FolderOpen,
  AlertTriangle,
  X,
} from "lucide-react";
import { toast } from "react-toastify";

import api from "../../services/api";

const initialStats = {
  total_projects: 0,
  published_projects: 0,
  draft_projects: 0,
  featured_projects: 0,
};

const statCards = [
  {
    key: "total_projects",
    name: "Total Projects",
    icon: FolderKanban,
    color: "text-blue-500",
    background: "bg-blue-500/10",
  },
  {
    key: "published_projects",
    name: "Published",
    icon: CheckCircle2,
    color: "text-emerald-500",
    background: "bg-emerald-500/10",
  },
  {
    key: "featured_projects",
    name: "Featured",
    icon: Star,
    color: "text-amber-500",
    background: "bg-amber-500/10",
  },
  {
    key: "draft_projects",
    name: "Drafts",
    icon: FileText,
    color: "text-violet-500",
    background: "bg-violet-500/10",
  },
];

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(initialStats);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);

  const fetchProjects = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const [statsResponse, projectsResponse] = await Promise.all([
        api.get("/projects/stats"),
        api.get("/projects"),
      ]);

      const statsData =
        statsResponse.data?.data ?? statsResponse.data;

      const projectsData =
        projectsResponse.data?.data ?? projectsResponse.data;

      if (!Array.isArray(projectsData)) {
        throw new Error("Invalid projects response.");
      }

      setStats({
        ...initialStats,
        ...statsData,
      });

      setProjects(projectsData.slice(0, 6));
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      toast.error("Unable to load dashboard data.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Open the custom confirmation modal.
  const deleteHandler = (project) => {
    setProjectToDelete(project);
  };

  // Delete only after the user confirms inside the modal.
  const confirmDeleteHandler = async () => {
    if (!projectToDelete || deletingId !== null) return;

    const project = projectToDelete;

    try {
      setDeletingId(project.id);

      await api.delete(`/projects/${project.id}`);

      setProjectToDelete(null);
      toast.success("Project deleted successfully.");

      await fetchProjects(true);
    } catch (error) {
      console.error("Project delete error:", error);
      toast.error(
        error.response?.data?.message || "Failed to delete project."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const closeDeleteModal = () => {
    if (deletingId !== null) return;
    setProjectToDelete(null);
  };

  // Allow closing the confirmation modal with the Escape key.
  useEffect(() => {
    if (!projectToDelete || deletingId !== null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeDeleteModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [projectToDelete, deletingId]);

  const statValues = {
    ...initialStats,
    ...stats,
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div
          className="
            h-10 w-10 animate-spin rounded-full
            border-4 border-[var(--border-color)]
            border-t-[var(--brand-primary)]
          "
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--brand-primary)]">
            Overview
          </p>

          <h1 className="mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Manage your portfolio projects and monitor their status.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => fetchProjects(true)}
            disabled={refreshing}
            className="
              inline-flex items-center gap-2 rounded-xl
              border border-[var(--border-color)]
              px-4 py-2.5 text-sm font-semibold
              text-[var(--text-secondary)]
              transition hover:bg-[var(--surface-muted)]
              disabled:cursor-not-allowed disabled:opacity-50
            "
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <Link
            to="/admin/add"
            className="
              inline-flex items-center gap-2 rounded-xl
              bg-[var(--brand-primary)] px-4 py-2.5
              text-sm font-semibold text-white
              shadow-md transition hover:opacity-90
            "
          >
            <Plus size={17} />
            Add Project
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.07 }}
              className="
                site-card rounded-2xl border
                border-[var(--border-color)]
                bg-[var(--surface-bg)] p-5
                transition-all duration-200
                hover:-translate-y-1
                hover:shadow-lg
              "
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[var(--text-muted)]">
                    {stat.name}
                  </p>

                  <p className="mt-3 text-3xl font-bold tabular-nums text-[var(--text-primary)]">
                    {statValues[stat.key]}
                  </p>
                </div>

                <div
                  className={`
                    flex h-12 w-12 items-center justify-center
                    rounded-xl ${stat.background} ${stat.color}
                  `}
                >
                  <Icon size={23} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Projects */}
      <section
        className="
          overflow-hidden rounded-2xl border
          border-[var(--border-color)]
          bg-[var(--surface-bg)]
        "
      >
        <div className="flex flex-col gap-3 border-b border-[var(--border-color)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Recent Projects
            </h2>

            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Your latest portfolio projects.
            </p>
          </div>

          <Link
            to="/admin/projects"
            className="
              inline-flex items-center gap-2 text-sm
              font-semibold text-[var(--brand-primary)]
              transition hover:opacity-75
            "
          >
            View All
            <ExternalLink size={15} />
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface-muted)] text-[var(--text-muted)]">
              <FolderOpen size={27} />
            </div>

            <h3 className="mt-4 font-semibold text-[var(--text-primary)]">
              No projects found
            </h3>

            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Start by adding your first portfolio project.
            </p>

            <Link
              to="/admin/add"
              className="
                mt-5 rounded-xl bg-[var(--brand-primary)]
                px-4 py-2.5 text-sm font-semibold text-white
                transition hover:opacity-90
              "
            >
              Create Project
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--surface-muted)]">
                  {[
                    "Project",
                    "Category",
                    "Status",
                    "Featured",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="
                        px-5 py-4 text-xs font-bold
                        uppercase tracking-wider
                        text-[var(--text-muted)]
                      "
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-[var(--border-color)]">
                {projects.map((project) => (
                  <tr
                    key={project.id}
                    className="transition hover:bg-[var(--surface-muted)]/60"
                  >
                    {/* Project */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {project.image_url ? (
                          <img
                            src={project.image_url}
                            alt={project.title}
                            className="h-11 w-11 shrink-0 rounded-xl border border-[var(--border-color)] object-cover"
                          />
                        ) : (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--text-muted)]">
                            <FolderKanban size={20} />
                          </div>
                        )}

                        <span className="max-w-52 truncate text-sm font-semibold text-[var(--text-primary)]">
                          {project.title}
                        </span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-[var(--brand-soft)]/15 px-3 py-1.5 text-xs font-semibold text-[var(--brand-primary)]">
                        {project.category || "Uncategorized"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`
                          inline-flex rounded-full px-3 py-1
                          text-xs font-semibold
                          ${
                            project.status === "published"
                              ? "bg-emerald-500/10 text-emerald-600"
                              : project.status === "draft"
                                ? "bg-amber-500/10 text-amber-600"
                                : "bg-[var(--surface-muted)] text-[var(--text-muted)]"
                          }
                        `}
                      >
                        {project.status || "Unknown"}
                      </span>
                    </td>

                    {/* Featured */}
                    <td className="px-5 py-4">
                      {project.featured ? (
                        <Star
                          size={19}
                          className="fill-amber-400 text-amber-400"
                        />
                      ) : (
                        <span className="text-xs text-[var(--text-muted)]">
                          No
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/admin/edit/${project.id}`)
                          }
                          title="Edit project"
                          aria-label={`Edit ${project.title}`}
                          className="
                            rounded-lg p-2
                            text-[var(--brand-primary)]
                            transition hover:bg-[var(--brand-soft)]/15
                          "
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteHandler(project)}
                          disabled={deletingId === project.id}
                          title="Delete project"
                          aria-label={`Delete ${project.title}`}
                          className="
                            rounded-lg p-2 text-rose-500
                            transition hover:bg-rose-500/10
                            disabled:cursor-not-allowed
                            disabled:opacity-40
                          "
                        >
                          {deletingId === project.id ? (
                            <RefreshCw size={17} className="animate-spin" />
                          ) : (
                            <Trash2 size={17} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {projectToDelete && (
          <motion.div
            className="
              fixed inset-0 z-[120] grid place-items-center
              bg-slate-950/60 p-4 backdrop-blur-sm
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeDeleteModal();
              }
            }}
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-project-title"
              aria-describedby="delete-project-description"
              className="
                relative w-full max-w-md overflow-hidden
                rounded-2xl border border-[var(--border-color)]
                bg-[var(--surface-bg)] shadow-2xl
              "
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between p-6 pb-4">
                <div className="flex items-start gap-4">
                  <div className="
                    flex h-12 w-12 shrink-0 items-center justify-center
                    rounded-2xl bg-rose-500/10 text-rose-500
                  ">
                    <AlertTriangle size={24} />
                  </div>

                  <div>
                    <h2
                      id="delete-project-title"
                      className="text-lg font-bold text-[var(--text-primary)]"
                    >
                      Delete project?
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">
                      Are you sure you want to delete this project? This action
                      cannot be undone.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeDeleteModal}
                  disabled={deletingId !== null}
                  aria-label="Close confirmation"
                  className="
                    rounded-lg p-2 text-[var(--text-muted)]
                    transition hover:bg-[var(--surface-muted)]
                    hover:text-[var(--text-primary)]
                    disabled:cursor-not-allowed disabled:opacity-40
                  "
                >
                  <X size={18} />
                </button>
              </div>

              <div className="
                mx-6 rounded-xl border border-[var(--border-color)]
                bg-[var(--surface-muted)]/60 px-4 py-3
              ">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Project to be deleted
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-[var(--text-primary)]">
                  {projectToDelete.title}
                </p>
              </div>

              <div className="
                flex flex-col-reverse gap-3 p-6 pt-5
                sm:flex-row sm:justify-end
              ">
                <button
                  type="button"
                  onClick={closeDeleteModal}
                  disabled={deletingId !== null}
                  className="
                    rounded-xl border border-[var(--border-color)]
                    px-5 py-2.5 text-sm font-semibold
                    text-[var(--text-secondary)] transition
                    hover:bg-[var(--surface-muted)]
                    disabled:cursor-not-allowed disabled:opacity-50
                  "
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={confirmDeleteHandler}
                  disabled={deletingId !== null}
                  className="
                    inline-flex items-center justify-center gap-2
                    rounded-xl bg-rose-600 px-5 py-2.5
                    text-sm font-semibold text-white shadow-sm
                    transition hover:bg-rose-700
                    disabled:cursor-not-allowed disabled:opacity-60
                  "
                >
                  {deletingId !== null ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 size={16} />
                      Delete Project
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
