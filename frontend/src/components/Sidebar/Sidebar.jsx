
import React from "react";
import { NavLink, Link } from "react-router-dom";
import { LogOut, X, ShieldCheck } from "lucide-react";

const Sidebar = ({
  navigation = [],
  user,
  logoutHandler,
  onNavigate,
}) => {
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
    <aside
      className="
        flex h-full min-h-0 flex-col
        border-r border-[var(--border-color)]
        bg-[var(--surface-bg)]
      "
    >
      {/* Brand */}
      <div
        className="
          flex h-20 shrink-0 items-center justify-between
          border-b border-[var(--border-color)] px-5 sm:px-6
        "
      >
        <Link
          to="/"
          onClick={onNavigate}
          className="group flex items-center gap-3"
        >
          <div
            className="
              flex h-10 w-10 items-center justify-center
              rounded-xl border border-[var(--border-color)]
              bg-[var(--brand-gradient)]
              text-lg font-extrabold text-white
              shadow-md transition-transform duration-200
              group-hover:scale-105
            "
          >
            L
          </div>

          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
              LATIF<span className="text-[var(--brand-primary)]">DEV</span>
            </h1>

            <p className="text-[10px] font-semibold tracking-[0.16em] text-[var(--text-muted)]">
              ADMIN PANEL
            </p>
          </div>
        </Link>

        {/* Mobile Close */}
        <button
          type="button"
          onClick={onNavigate}
          aria-label="Close sidebar"
          className="
            rounded-lg p-2 text-[var(--text-muted)]
            transition-colors
            hover:bg-[var(--surface-muted)]
            hover:text-[var(--text-primary)]
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[var(--brand-primary)]
            lg:hidden
          "
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
        <p
          className="
            mb-4 px-3 text-[10px] font-bold
            uppercase tracking-[0.16em]
            text-[var(--text-muted)]
          "
        >
          Workspace
        </p>

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/admin"}
              onClick={onNavigate}
              className={({ isActive }) => `
                group flex items-center gap-3
                rounded-xl px-3 py-3
                text-sm font-semibold
                transition-all duration-200
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[var(--brand-primary)]
                ${
                  isActive
                    ? "bg-[var(--brand-primary)] text-white shadow-md shadow-[var(--focus-ring)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface-muted)] hover:text-[var(--brand-primary)]"
                }
              `}
            >
              <Icon size={19} className="shrink-0" />
              <span className="truncate">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Account */}
      <div className="shrink-0 border-t border-[var(--border-color)] p-4">
        <div
          className="
            flex min-w-0 items-center gap-3
            rounded-xl border border-[var(--border-color)]
            bg-[var(--surface-muted)] p-3
          "
        >
          {/* Avatar */}
          <div
            className="
              flex h-10 w-10 shrink-0 items-center
              justify-center rounded-full
              bg-[var(--brand-gradient)]
              text-sm font-bold text-white
            "
          >
            {initials || "U"}
          </div>

          {/* User Details */}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-[var(--text-primary)]">
              {displayName}
            </p>

            <div className="mt-1 flex min-w-0 items-center gap-1.5">
              <ShieldCheck
                size={12}
                className="shrink-0 text-[var(--brand-primary)]"
              />

              <span className="truncate text-xs text-[var(--text-muted)]">
                {displayRole}
              </span>
            </div>
          </div>
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={logoutHandler}
          className="
            mt-3 flex w-full items-center gap-3
            rounded-xl px-3 py-3
            text-sm font-semibold text-rose-500
            transition-all duration-200
            hover:bg-rose-500/10
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-rose-500
          "
        >
          <LogOut size={19} className="shrink-0" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
