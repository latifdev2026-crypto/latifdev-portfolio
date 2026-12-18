
import React, { useEffect, useState } from "react";
import { FaInstagram,FaLinkedin,FaGithub } from "react-icons/fa6";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Camera,
  AtSign,
  FileText,
  Briefcase,
  FileUser,
  Save,
  X,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import api from "../../services/api";

const INITIAL_FORM = {
  full_name: "",
  username: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  bio: "",
  role: "",
  headline: "",
  github_url: "",
  linkedin_url: "",
  instagram_url: "",
  cv_url: "",
};

const inputClass = `
  w-full rounded-xl border border-[var(--border-color)]
  bg-[var(--surface-bg)] px-4 py-3
  text-[var(--text-primary)] placeholder:text-[var(--text-muted)]
  outline-none transition-all duration-200
  focus:border-[var(--brand-primary)]
  focus:ring-4 focus:ring-[var(--focus-ring)]
`;

const labelClass = `
  mb-2 block text-sm font-medium
  text-[var(--text-secondary)]
`;

const ProfileForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  // Release object URL when preview changes or component unmounts.
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const changeHandler = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setMessage("");
  };

  const avatarHandler = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Avatar size must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    setAvatar(file);
    setPreview(URL.createObjectURL(file));
    setMessage("");
  };

  const removeAvatar = () => {
    setAvatar(null);
    setPreview(null);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = "Full name is required.";
    }

    if (!formData.username.trim()) {
      newErrors.username = "Username is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);
      setMessage("");

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value.trim());
      });

      if (avatar) {
        data.append("avatar", avatar);
      }

      const response = await api.post("/profile", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (!response.data.success) {
        throw new Error(
          response.data.message || "Profile creation failed."
        );
      }

      setSuccess(true);
      setMessage(
        response.data.message || "Profile created successfully."
      );

    } catch (error) {
      console.error("Create profile error:", error);

      const status = error.response?.status;

      if (status === 409) {
        setMessage(
          "A profile already exists. Please use Update Profile instead."
        );
      } else if (status === 401) {
        setMessage(
          "Your session has expired. Please log in again."
        );
      } else {
        setMessage(
          error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  const renderField = ({
    name,
    label,
    placeholder,
    icon: Icon,
    type = "text",
    required = false,
  }) => (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            className="
              absolute left-4 top-1/2 -translate-y-1/2
              text-[var(--text-muted)]
            "
          />
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={formData[name]}
          onChange={changeHandler}
          placeholder={placeholder}
          required={required}
          disabled={loading}
          className={`${inputClass} ${Icon ? "pl-11" : ""}`}
        />
      </div>

      {errors[name] && (
        <p className="mt-1.5 text-xs text-red-500">
          {errors[name]}
        </p>
      )}
    </div>
  );

  if (success) {
    return (
      <div
        className="
          mx-auto max-w-2xl rounded-2xl
          border border-[var(--border-color)]
          bg-[var(--surface-bg)] p-8 text-center
          shadow-sm
        "
      >
        <CheckCircle2
          size={56}
          className="mx-auto mb-4 text-green-500"
        />

        <h2 className="text-2xl font-bold text-[var(--text-primary)]">
          Profile Created Successfully!
        </h2>

        <p className="mt-3 text-[var(--text-secondary)]">
          {message}
        </p>

        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Your primary portfolio profile has been created.
          You can manage its information through Update Profile.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
          <User size={16} />
          <span>Profile Management</span>
          <span>/</span>
          <span className="text-[var(--brand-primary)]">
            Create Profile
          </span>
        </div>

        <h1 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Create Your Profile
        </h1>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Add your professional information to your LATIFDEV portfolio.
        </p>
      </div>

      <form
        onSubmit={submitHandler}
        className="
          overflow-hidden rounded-2xl
          border border-[var(--border-color)]
          bg-[var(--surface-bg)] shadow-sm
        "
      >
        {/* Profile Banner */}
        <div
          className="
            relative h-36 overflow-hidden
            bg-gradient-to-r from-[#5840FF] via-[#765CFF] to-[#9B70FF]
          "
        >
          <div className="absolute -right-10 -top-20 h-56 w-56 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 left-20 h-48 w-48 rounded-full bg-white/10" />

          <div className="absolute bottom-5 left-6 text-white">
            <h2 className="text-xl font-semibold">
              Professional Profile
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Tell visitors about yourself.
            </p>
          </div>
        </div>

        <div className="space-y-8 p-5 sm:p-8">

          {/* Avatar */}
          <div className="-mt-20 flex flex-col items-start gap-4 sm:flex-row sm:items-end">
            <div
              className="
                relative flex h-28 w-28 shrink-0 items-center
                justify-center overflow-hidden rounded-2xl
                border-4 border-[var(--surface-bg)]
                bg-[var(--surface-muted)] shadow-md
              "
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Avatar preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <User
                  size={42}
                  className="text-[var(--text-muted)]"
                />
              )}

              {preview && (
                <button
                  type="button"
                  onClick={removeAvatar}
                  className="
                    absolute right-1 top-1 rounded-full
                    bg-black/70 p-1.5 text-white
                    transition hover:bg-red-500
                  "
                  aria-label="Remove avatar"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="space-y-2 pt-2">
              <label
                htmlFor="avatar"
                className="
                  inline-flex cursor-pointer items-center gap-2
                  rounded-xl border border-[var(--border-color)]
                  px-4 py-2.5 mt-4 text-sm font-medium
                  text-[var(--text-primary)] transition
                  hover:border-[var(--brand-primary)]
                  hover:text-[var(--brand-primary)]
                "
              >
                <Camera size={17} />
                Upload Avatar
              </label>

              <input
                id="avatar"
                type="file"
                accept="image/*"
                onChange={avatarHandler}
                disabled={loading}
                className="hidden"
              />

              <p className="text-xs text-[var(--text-muted)]">
                JPG, PNG or WEBP. Maximum 5MB.
              </p>
            </div>
          </div>

          {/* Personal Information */}
          <section className="space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                Personal Information
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Your basic identity and contact information.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {renderField({
                name: "full_name",
                label: "Full Name",
                placeholder: "Enter your full name",
                icon: User,
                required: true,
              })}

              {renderField({
                name: "username",
                label: "Username",
                placeholder: "Enter your username",
                icon: AtSign,
                required: true,
              })}

              {renderField({
                name: "email",
                label: "Email Address",
                placeholder: "example@email.com",
                icon: Mail,
                type: "email",
                required: true,
              })}

              {renderField({
                name: "phone",
                label: "Phone Number",
                placeholder: "Enter your phone number",
                icon: Phone,
              })}

              {renderField({
                name: "location",
                label: "Location",
                placeholder: "City, Country",
                icon: MapPin,
              })}

              {renderField({
                name: "website",
                label: "Personal Website",
                placeholder: "https://example.com",
                icon: Globe,
              })}
            </div>
          </section>

          <div className="border-t border-[var(--border-color)]" />

          {/* Professional Information */}
          <section className="space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                Professional Information
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Introduce your professional identity.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {renderField({
                name: "role",
                label: "Professional Role",
                placeholder: "Full Stack Developer",
                icon: Briefcase,
              })}

              {renderField({
                name: "headline",
                label: "Professional Headline",
                placeholder: "Junior Full Stack Developer",
                icon: FileText,
              })}
            </div>

            <div>
              <label htmlFor="bio" className={labelClass}>
                Biography
              </label>

              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={changeHandler}
                maxLength={500}
                rows={5}
                placeholder="Write a short professional introduction..."
                disabled={loading}
                className={inputClass + " resize-y"}
              />

              <div className="mt-1 text-right text-xs text-[var(--text-muted)]">
                {formData.bio.length}/500
              </div>
            </div>
          </section>

          <div className="border-t border-[var(--border-color)]" />

          {/* Social Links */}
          <section className="space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                Social Links & CV
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Add your professional links.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {renderField({
                name: "github_url",
                label: "GitHub",
                placeholder: "https://github.com/username",
                icon: FaGithub,
              })}

              {renderField({
                name: "linkedin_url",
                label: "LinkedIn",
                placeholder: "https://linkedin.com/in/username",
                icon: FaLinkedin,
              })}

              {renderField({
                name: "instagram_url",
                label: "Instagram",
                placeholder: "https://instagram.com/username",
                icon: FaInstagram,
              })}

              {renderField({
                name: "cv_url",
                label: "CV / Resume URL",
                placeholder: "https://example.com/cv.pdf",
                icon: FileUser,
              })}
            </div>
          </section>

          {/* API Feedback */}
          {message && (
            <div
              className={`
                flex items-start gap-3 rounded-xl border p-4 text-sm
                ${
                  message.includes("successfully")
                    ? "border-green-500/30 bg-green-500/10 text-green-600"
                    : "border-red-500/30 bg-red-500/10 text-red-500"
                }
              `}
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>{message}</p>
            </div>
          )}

          {/* Submit */}
          <div className="flex flex-col-reverse gap-3 border-t border-[var(--border-color)] pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => {
                setFormData(INITIAL_FORM);
                setAvatar(null);
                setPreview(null);
                setErrors({});
                setMessage("");
              }}
              disabled={loading}
              className="
                rounded-xl border border-[var(--border-color)]
                px-5 py-3 text-sm font-medium
                text-[var(--text-secondary)] transition
                hover:bg-[var(--surface-muted)]
                disabled:cursor-not-allowed disabled:opacity-50
              "
            >
              Reset Form
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                inline-flex items-center justify-center gap-2
                rounded-xl bg-gradient-to-r from-[#5840FF] to-[#765CFF]
                px-6 py-3 text-sm font-semibold text-white
                shadow-md shadow-[#5840FF]/20 transition
                hover:-translate-y-0.5 hover:shadow-lg
                disabled:cursor-not-allowed disabled:opacity-60
              "
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Creating Profile...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Create Profile
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProfileForm;
