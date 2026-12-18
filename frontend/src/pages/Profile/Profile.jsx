
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  UserCircle,
  MapPin,
  Globe,
  Pencil,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

import useProfile from "../../context/useProfile";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const getWebsiteUrl = (website) => {
  if (!website) return null;

  return /^https?:\/\//i.test(website)
    ? website
    : `https://${website}`;
};

const Profile = () => {
  const { profile, loading, error, refreshProfile } = useProfile();
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    setAvatarFailed(false);
  }, [profile?.avatar]);

  const avatarUrl = profile?.avatar || null;
  const websiteUrl = getWebsiteUrl(profile?.website);

  if (loading) {
    return (
      <main className="site-container flex min-h-[65vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="size-9 animate-spin rounded-full border-2 border-brand/20 border-t-brand" />
          <p className="text-sm text-muted">Loading profile...</p>
        </div>
      </main>
    );
  }

  if (error && error !== "Profile not found!") {
    return (
      <main className="site-container flex min-h-[60vh] items-center justify-center">
        <div className="flex max-w-sm flex-col items-center text-center">
          <p className="mb-4 text-sm text-muted">
            {error}
          </p>
          <button
            onClick={() => refreshProfile()}
            className="inline-flex items-center gap-2 rounded-control bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="site-container flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <UserCircle size={48} className="mx-auto mb-3 text-muted" />
          <p className="text-foreground font-semibold">
            Profile not found
          </p>
          <p className="mt-1 text-sm text-muted">
            Your profile information is not available.
          </p>
          <Link
            to="/admin/profile/edit"
            className="mt-5 inline-flex items-center gap-2 rounded-control bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
          >
            <Pencil size={16} />
            Create Profile
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="site-container py-8 sm:py-12">
      <section className="mx-auto w-full max-w-4xl">

        {/* Page Header */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              Account
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              My Profile
            </h1>
            <p className="mt-2 text-sm text-muted">
              Manage your personal information and public profile.
            </p>
          </div>

          <Link
            to={`/admin/update/${1}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-control bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-hover"
          >
            <Pencil size={16} />
            <span className="hidden sm:inline">Edit Profile</span>
            <span className="sm:hidden">Edit</span>
          </Link>
        </div>

        {/* Profile */}
        <div className="site-card overflow-hidden px-5 py-10 sm:px-10 sm:py-12">

          {/* Centered Avatar */}
          <div className="flex flex-col items-center text-center">

            <div className="relative mb-6">
              <div className="size-32 overflow-hidden rounded-full bg-surface-muted shadow-lg ring-4 ring-surface sm:size-40">
                {avatarUrl && !avatarFailed ? (
                  <img
                    src={profile.avatar}
                    alt={profile.full_name || "Profile"}
                    className="size-full object-cover"
                    onError={() => setAvatarFailed(true)}
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <UserCircle
                      size={76}
                      strokeWidth={1.2}
                      className="text-muted"
                    />
                  </div>
                )}
              </div>

              {/* Online Indicator */}
              <span
                className="absolute bottom-2 right-2 size-5 rounded-full bg-emerald-500 ring-[5px] ring-surface"
                title="Online"
                aria-label="Online"
              />
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {profile.full_name || "Your Name"}
            </h2>

            {profile.username && (
              <p className="mt-2 text-sm font-medium text-muted">
                @{profile.username}
              </p>
            )}

            {profile.headline && (
              <p className="mt-3 max-w-lg text-sm font-medium text-brand">
                {profile.headline}
              </p>
            )}

            {profile.bio && (
              <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
                {profile.bio}
              </p>
            )}

            {/* Profile Details */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted">

              {profile.location && (
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} className="text-brand" />
                  {profile.location}
                </span>
              )}

              {websiteUrl && (
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-brand"
                >
                  <Globe size={16} className="text-brand" />
                  Website
                  <ExternalLink size={13} />
                </a>
              )}
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center justify-center gap-3">
              {profile.github_url && (
                <a
                  href={profile.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex size-10 items-center justify-center rounded-full bg-surface-muted text-muted transition hover:bg-brand hover:text-white"
                >
                  <FaGithub size={18} />
                </a>
              )}

              {profile.linkedin_url && (
                <a
                  href={profile.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex size-10 items-center justify-center rounded-full bg-surface-muted text-muted transition hover:bg-brand hover:text-white"
                >
                  <FaLinkedin size={18} />
                </a>
              )}
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default Profile;
