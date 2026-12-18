
import React from "react";
import { Menu, ChevronRight, ShieldCheck } from "lucide-react";

const AdminNavbar = ({ user, title, onMenuClick }) => {
  const displayName =
    user?.full_name?.trim() || user?.username || "Administrator";

  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  const displayRole = user?.role
    ? user.role
        .replace(/[_-]/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    : "Admin";

  return (
    <header
      className="
        sticky top-0 z-20 flex h-20 items-center
        justify-between gap-3 border-b
        border-[var(--border-color)]
        bg-[var(--surface-bg)]/90
        px-4 backdrop-blur-xl
        sm:px-6 lg:px-8
      "
    >
      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="
            shrink-0 rounded-xl
            border border-[var(--border-color)]
            p-2.5 text-[var(--text-secondary)]
            transition-all duration-200
            hover:border-[var(--brand-primary)]
            hover:bg-[var(--brand-soft)]/10
            hover:text-[var(--brand-primary)]
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[var(--brand-primary)]
            lg:hidden
          "
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>Admin</span>
            <ChevronRight size={13} className="shrink-0" />
            <span className="truncate font-semibold text-[var(--brand-primary)]">
              {title || "Dashboard"}
            </span>
          </div>

          <h2 className="mt-1 truncate text-lg font-bold text-[var(--text-primary)] sm:text-xl">
            {title || "Dashboard"}
          </h2>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-3">
        {/* User Information */}
        <div className="hidden min-w-0 text-right sm:block">
          <p className="max-w-40 truncate text-sm font-bold text-[var(--text-primary)]">
            {displayName}
          </p>

          <div className="mt-1 flex items-center justify-end gap-1.5">
            <ShieldCheck
              size={13}
              className="text-[var(--brand-primary)]"
            />

            <span className="text-xs text-[var(--text-muted)]">
              {displayRole}
            </span>
          </div>

          {user?.email && (
            <p className="mt-0.5 hidden max-w-48 truncate text-[11px] text-[var(--text-muted)] lg:block">
              {user.email}
            </p>
          )}
        </div>

        {/* Avatar */}
        <div
          title={displayName}
          aria-label={`User: ${displayName}`}
          className="
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-full
            bg-[var(--brand-gradient)]
            text-sm font-bold text-white
            ring-4 ring-[var(--brand-soft)]/20
            select-none
          "
        >
          {initials || "U"}
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
