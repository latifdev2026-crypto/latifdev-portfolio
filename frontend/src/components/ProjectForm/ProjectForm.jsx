
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  UploadCloud,
  ImagePlus,
  Trash2,
  Star,
  Globe,
  FolderKanban,
  LoaderCircle,
  Save,
  ChevronDown,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { toast } from "react-toastify";

import api from "../../services/api";

const initialFormData = {
  title: "",
  description: "",
  category: "Web Development",
  technologies: [],
  project_url: "",
  github_url: "",
  featured: false,
  status: "draft",
};

const MAX_IMAGES = 8;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const normalizeTechnologies = (technologies) => {
  if (Array.isArray(technologies)) {
    return technologies;
  }

  if (typeof technologies === "string") {
    try {
      const parsed = JSON.parse(technologies);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }
  }

  return [];
};

const ProjectForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditing = Boolean(id);

  const [formData, setFormData] = useState(initialFormData);
  const [categories, setCategories] = useState([]);

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);

  const [technologyInput, setTechnologyInput] = useState("");

  const [filePreviews, setFilePreviews] = useState([]);

  // Create and clean temporary image previews.
  useEffect(() => {
    const previews = selectedFiles.map((file) =>
      URL.createObjectURL(file)
    );

    setFilePreviews(previews);

    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedFiles]);

  // Lock background scrolling while modal is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Load categories and project data.
  useEffect(() => {
    const initializeForm = async () => {
      await fetchCategories();

      if (isEditing) {
        await fetchProject();
      }
    };

    initializeForm();
  }, [id, isEditing]);

  // Close modal with Escape key.
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && !loading) {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [loading]);

  const closeModal = () => {
    navigate("/admin");
  };

  const fetchCategories = async () => {
  try {
    const apiBaseURL = api.defaults.baseURL.replace(/\/+$/, "");

    const serverOrigin = apiBaseURL.replace(/\/api\/v1$/, "");

    const response = await api.get(
      `${serverOrigin}/api/category/all`
    );

    console.log("Categories API Response:", response.data);

    const result = response.data?.result;

    setCategories(Array.isArray(result) ? result : []);
  } catch (error) {
    console.error("Category loading error:", error);
    toast.error("Failed to load categories.");
  }
};

  const fetchProject = async () => {
    try {
      setFetching(true);

      const response = await api.get(`/projects/${id}`);

      const result =
        response.data?.data ?? response.data;

      const project =
        result?.project ?? result;

      if (!project || !project.id) {
        toast.error("Project not found.");
        closeModal();
        return;
      }

      setFormData({
        title: project.title || "",
        description: project.description || "",
        category: project.category || "Web Development",
        technologies: normalizeTechnologies(
          project.technologies
        ),
        project_url: project.project_url || "",
        github_url: project.github_url || "",
        featured:
          Boolean(Number(project.featured)) ||
          project.featured === true,
        status: project.status || "draft",
      });

      const images = [];

      if (project.image_url) {
        images.push(project.image_url);
      }

      if (Array.isArray(project.images)) {
        project.images.forEach((image) => {
          if (
            image.image_url &&
            !images.includes(image.image_url)
          ) {
            images.push(image.image_url);
          }
        });
      }

      setExistingImages(images);
    } catch (error) {
      console.error("Project loading error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to load project."
      );
    } finally {
      setFetching(false);
    }
  };

  const changeHandler = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const addTechnology = () => {
    const technology = technologyInput.trim();

    if (!technology) return;

    const alreadyExists = formData.technologies.some(
      (item) =>
        item.toLowerCase() === technology.toLowerCase()
    );

    if (alreadyExists) {
      setTechnologyInput("");
      return;
    }

    setFormData((previous) => ({
      ...previous,
      technologies: [
        ...previous.technologies,
        technology,
      ],
    }));

    setTechnologyInput("");
  };

  const removeTechnology = (technologyToRemove) => {
    setFormData((previous) => ({
      ...previous,
      technologies: previous.technologies.filter(
        (technology) => technology !== technologyToRemove
      ),
    }));
  };

  const technologyKeyHandler = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addTechnology();
    }
  };

  const imageChangeHandler = (event) => {
    const files = Array.from(event.target.files || []);

    if (!files.length) return;

    const validFiles = [];

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        toast.error(
          `${file.name}: Only JPG, PNG and WEBP are allowed.`
        );
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        toast.error(
          `${file.name}: Maximum image size is 5MB.`
        );
        continue;
      }

      validFiles.push(file);
    }

    const remainingSlots = MAX_IMAGES - selectedFiles.length;
    const acceptedFiles = validFiles.slice(0, remainingSlots);

    if (validFiles.length > remainingSlots) {
      toast.warning(
        `You can upload a maximum of ${MAX_IMAGES} images.`
      );
    }

    if (acceptedFiles.length) {
      setSelectedFiles((previous) => [
        ...previous,
        ...acceptedFiles,
      ]);
    }

    // Allow selecting the same file again.
    event.target.value = "";
  };

  const removeSelectedImage = (index) => {
    setSelectedFiles((previous) =>
      previous.filter((_, fileIndex) => fileIndex !== index)
    );
  };

  const removeExistingImage = (index) => {
    setExistingImages((previous) =>
      previous.filter((_, imageIndex) => imageIndex !== index)
    );
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Project title is required.");
      return;
    }

    if (selectedFiles.length > MAX_IMAGES) {
      toast.error("Maximum 8 images are allowed.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("title", formData.title.trim());
      data.append("description", formData.description.trim());
      data.append("category", formData.category);
      data.append(
        "technologies",
        JSON.stringify(formData.technologies)
      );
      data.append("project_url", formData.project_url.trim());
      data.append("github_url", formData.github_url.trim());
      data.append("featured", String(formData.featured));
      data.append("status", formData.status);

      // Backend expects the Multer field name "images".
      selectedFiles.forEach((file) => {
        data.append("images", file);
      });

      if (isEditing) {
        await api.put(`/projects/update/${id}`, data);

        toast.success("Project updated successfully.");
      } else {
        await api.post("/projects/create", data);

        toast.success("Project created successfully.");
      }

      closeModal();
    } catch (error) {
      console.error("Project save error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to save project."
      );
    } finally {
      setLoading(false);
    }
  };

  const totalImages = existingImages.length + selectedFiles.length;

  const inputClass = `
    w-full rounded-xl border border-[var(--border-color)]
    bg-[var(--page-bg)] px-4 py-3
    text-sm text-[var(--text-primary)]
    placeholder:text-[var(--text-muted)]
    outline-none transition
    focus:border-[var(--brand-primary)]
    focus:ring-2 focus:ring-[var(--brand-primary)]/15
  `;

  const labelClass = `
    mb-2 block text-sm font-semibold
    text-[var(--text-primary)]
  `;

  const buttonClass = `
    inline-flex items-center justify-center gap-2
    rounded-xl px-5 py-3 text-sm font-semibold
    transition disabled:cursor-not-allowed disabled:opacity-50
  `;

  return (
    <AnimatePresence>
      <motion.div
        className="
          fixed inset-0 z-[100]
          flex items-center justify-center
          bg-slate-950/60 p-3 backdrop-blur-sm
          sm:p-6
        "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget && !loading) {
            closeModal();
          }
        }}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0, y: 25, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.22 }}
          className="
            flex max-h-[94vh] w-full max-w-3xl
            flex-col overflow-hidden rounded-2xl
            border border-[var(--border-color)]
            bg-[var(--surface-bg)]
            shadow-2xl sm:rounded-3xl
          "
        >
          {/* Modal Header */}
          <div
            className="
              flex shrink-0 items-center justify-between
              border-b border-[var(--border-color)]
              px-5 py-4 sm:px-7 sm:py-5
            "
          >
            <div className="flex items-center gap-3">
              <div
                className="
                  flex h-11 w-11 items-center justify-center
                  rounded-xl bg-[var(--brand-primary)]/10
                  text-[var(--brand-primary)]
                "
              >
                <FolderKanban size={22} />
              </div>

              <div>
                <h2
                  id="project-modal-title"
                  className="
                    text-lg font-bold
                    text-[var(--text-primary)]
                    sm:text-xl
                  "
                >
                  {isEditing ? "Edit Project" : "Create Project"}
                </h2>

                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {isEditing
                    ? "Update your project information"
                    : "Add a new project to your portfolio"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={closeModal}
              disabled={loading}
              aria-label="Close modal"
              className="
                rounded-xl p-2.5
                text-[var(--text-muted)]
                transition hover:bg-[var(--surface-muted)]
                hover:text-[var(--text-primary)]
                disabled:opacity-40
              "
            >
              <X size={21} />
            </button>
          </div>

          {/* Modal Content */}
          {fetching ? (
            <div className="flex min-h-[400px] flex-1 items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <LoaderCircle
                  size={34}
                  className="animate-spin text-[var(--brand-primary)]"
                />
                <p className="text-sm text-[var(--text-muted)]">
                  Loading project...
                </p>
              </div>
            </div>
          ) : (
            <form
              onSubmit={submitHandler}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
                {/* Project Information */}
                <section className="space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">
                      Project Information
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      Basic details about your project.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="title" className={labelClass}>
                      Project Title <span className="text-rose-500">*</span>
                    </label>

                    <input
                      id="title"
                      name="title"
                      type="text"
                      required
                      maxLength={150}
                      value={formData.title}
                      onChange={changeHandler}
                      placeholder="e.g. Online Store Management System"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className={labelClass}
                    >
                      Description
                    </label>

                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      value={formData.description}
                      onChange={changeHandler}
                      placeholder="Describe your project, its features and purpose..."
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="category"
                        className={labelClass}
                      >
                        Category
                      </label>

                      <div className="relative">
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={changeHandler}
                          className={`${inputClass} appearance-none pr-10`}
                        >
                          {!categories.some(
                            (item) => item.name === formData.category
                          ) && (
                            <option value={formData.category}>
                              {formData.category}
                            </option>
                          )}

                          {categories.map((category) => (
                            <option
                              key={category.id}
                              value={category.name}
                            >
                              {category.name}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          size={17}
                          className="
                            pointer-events-none absolute right-4
                            top-1/2 -translate-y-1/2
                            text-[var(--text-muted)]
                          "
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="status"
                        className={labelClass}
                      >
                        Publication Status
                      </label>

                      <div className="relative">
                        <select
                          id="status"
                          name="status"
                          value={formData.status}
                          onChange={changeHandler}
                          className={`${inputClass} appearance-none pr-10`}
                        >
                          <option value="draft">Draft</option>
                          <option value="published">Published</option>
                          <option value="archived">Archived</option>
                        </select>

                        <ChevronDown
                          size={17}
                          className="
                            pointer-events-none absolute right-4
                            top-1/2 -translate-y-1/2
                            text-[var(--text-muted)]
                          "
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <div className="h-px bg-[var(--border-color)]" />

                {/* Technologies */}
                <section>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    Technologies
                  </h3>

                  <p className="mb-3 mt-1 text-xs text-[var(--text-muted)]">
                    Add technologies used in this project.
                  </p>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={technologyInput}
                      onChange={(event) =>
                        setTechnologyInput(event.target.value)
                      }
                      onKeyDown={technologyKeyHandler}
                      placeholder="React, Node.js, MySQL..."
                      className={inputClass}
                    />

                    <button
                      type="button"
                      onClick={addTechnology}
                      className="
                        shrink-0 rounded-xl
                        bg-[var(--brand-primary)] px-5
                        text-sm font-semibold text-white
                        transition hover:opacity-90
                      "
                    >
                      Add
                    </button>
                  </div>

                  {formData.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {formData.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="
                            inline-flex items-center gap-2
                            rounded-lg border
                            border-[var(--brand-primary)]/20
                            bg-[var(--brand-primary)]/10
                            px-3 py-2 text-xs font-semibold
                            text-[var(--brand-primary)]
                          "
                        >
                          {technology}

                          <button
                            type="button"
                            onClick={() =>
                              removeTechnology(technology)
                            }
                            aria-label={`Remove ${technology}`}
                            className="transition hover:text-rose-500"
                          >
                            <X size={14} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </section>

                <div className="h-px bg-[var(--border-color)]" />

                {/* Project Links */}
                <section>
                  <h3 className="mb-4 text-sm font-bold text-[var(--text-primary)]">
                    Project Links
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="project_url"
                        className={labelClass}
                      >
                        Live Demo
                      </label>

                      <div className="relative">
                        <Globe
                          size={17}
                          className="
                            absolute left-4 top-1/2
                            -translate-y-1/2
                            text-[var(--text-muted)]
                          "
                        />

                        <input
                          id="project_url"
                          name="project_url"
                          type="url"
                          value={formData.project_url}
                          onChange={changeHandler}
                          placeholder="https://example.com"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="github_url"
                        className={labelClass}
                      >
                        GitHub Repository
                      </label>

                      <div className="relative">
                        <FaGithub
                          size={17}
                          className="
                            absolute left-4 top-1/2
                            -translate-y-1/2
                            text-[var(--text-muted)]
                          "
                        />

                        <input
                          id="github_url"
                          name="github_url"
                          type="url"
                          value={formData.github_url}
                          onChange={changeHandler}
                          placeholder="https://github.com/..."
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>
                  </div>
                </section>

                <div className="h-px bg-[var(--border-color)]" />

                {/* Image Upload */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-[var(--text-primary)]">
                        Project Images
                      </h3>

                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        JPG, PNG or WEBP · Maximum 5MB each
                      </p>
                    </div>

                    <span className="rounded-lg bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]">
                      {totalImages}/{MAX_IMAGES}
                    </span>
                  </div>

                  {existingImages.length > 0 && (
                    <div className="mb-4">
                      <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                        Current images
                      </p>

                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {existingImages.map((image, index) => (
                          <div
                            key={`${image}-${index}`}
                            className="
                              group relative aspect-video
                              overflow-hidden rounded-xl
                              border border-[var(--border-color)]
                              bg-[var(--surface-muted)]
                            "
                          >
                            <img
                              src={image}
                              alt={`Current project image ${index + 1}`}
                              className="h-full w-full object-cover"
                            />

                            <button
                              type="button"
                              onClick={() =>
                                removeExistingImage(index)
                              }
                              title="Remove image"
                              className="
                                absolute right-2 top-2
                                rounded-lg bg-rose-500 p-2
                                text-white opacity-100
                                transition sm:opacity-0
                                sm:group-hover:opacity-100
                              "
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>

                      <p className="mt-2 text-xs text-[var(--text-muted)]">
                        Removing existing images in this preview does not
                        change the server until you upload replacement images.
                      </p>
                    </div>
                  )}

                  {filePreviews.length > 0 && (
                    <div className="mb-4">
                      <p className="mb-2 text-xs font-medium text-[var(--text-muted)]">
                        New images
                      </p>

                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {filePreviews.map((preview, index) => (
                          <div
                            key={`${preview}-${index}`}
                            className="
                              group relative aspect-video
                              overflow-hidden rounded-xl
                              border border-[var(--brand-primary)]/30
                              bg-[var(--surface-muted)]
                            "
                          >
                            <img
                              src={preview}
                              alt={`New project image ${index + 1}`}
                              className="h-full w-full object-cover"
                            />

                            <button
                              type="button"
                              onClick={() =>
                                removeSelectedImage(index)
                              }
                              title="Remove image"
                              className="
                                absolute right-2 top-2
                                rounded-lg bg-rose-500 p-2
                                text-white opacity-100
                                transition sm:opacity-0
                                sm:group-hover:opacity-100
                              "
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {totalImages < MAX_IMAGES && (
                    <label
                      className="
                        flex cursor-pointer flex-col
                        items-center justify-center
                        rounded-2xl border-2 border-dashed
                        border-[var(--border-color)]
                        bg-[var(--page-bg)] px-5 py-8
                        text-center transition
                        hover:border-[var(--brand-primary)]
                        hover:bg-[var(--brand-primary)]/5
                      "
                    >
                      <div
                        className="
                          mb-3 flex h-12 w-12 items-center
                          justify-center rounded-xl
                          bg-[var(--brand-primary)]/10
                          text-[var(--brand-primary)]
                        "
                      >
                        <UploadCloud size={24} />
                      </div>

                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        Click to upload images
                      </span>

                      <span className="mt-1 text-xs text-[var(--text-muted)]">
                        Select up to {MAX_IMAGES - selectedFiles.length} more
                      </span>

                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={imageChangeHandler}
                        className="hidden"
                      />
                    </label>
                  )}
                </section>

                <div className="h-px bg-[var(--border-color)]" />

                {/* Featured */}
                <label
                  className="
                    flex cursor-pointer items-center
                    justify-between gap-4 rounded-2xl
                    border border-[var(--border-color)]
                    bg-[var(--page-bg)] p-4 transition
                    hover:border-[var(--brand-primary)]/40
                  "
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="
                        flex h-10 w-10 items-center
                        justify-center rounded-xl
                        bg-amber-500/10 text-amber-500
                      "
                    >
                      <Star size={20} />
                    </div>

                    <div>
                      <span className="block text-sm font-semibold text-[var(--text-primary)]">
                        Featured Project
                      </span>

                      <span className="mt-1 block text-xs text-[var(--text-muted)]">
                        Highlight this project in your portfolio.
                      </span>
                    </div>
                  </div>

                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={changeHandler}
                    className="
                      h-5 w-5 shrink-0 cursor-pointer
                      accent-[var(--brand-primary)]
                    "
                  />
                </label>
              </div>

              {/* Modal Footer */}
              <div
                className="
                  flex shrink-0 flex-col-reverse gap-3
                  border-t border-[var(--border-color)]
                  bg-[var(--surface-bg)] px-5 py-4
                  sm:flex-row sm:justify-end sm:px-7
                "
              >
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  className={`
                    ${buttonClass}
                    border border-[var(--border-color)]
                    text-[var(--text-secondary)]
                    hover:bg-[var(--surface-muted)]
                  `}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className={`
                    ${buttonClass}
                    bg-[var(--brand-primary)]
                    text-white shadow-lg
                    shadow-[var(--brand-primary)]/20
                    hover:opacity-90
                  `}
                >
                  {loading ? (
                    <>
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                      />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={17} />
                      {isEditing
                        ? "Save Changes"
                        : "Create Project"}
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectForm;
