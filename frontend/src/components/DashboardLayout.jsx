
import { useState, useEffect } from "react";
import {
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
  HiHome,
  HiFolder,
  HiPlus,
} from "react-icons/hi";

import {
  MessageCircle,
  UserRound,
  Eye,
} from "lucide-react";

import Sidebar from "./Sidebar/Sidebar";
import AdminNavbar from "./AdminNavbar/AdminNavbar";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: HiHome },
  { name: "Projects", href: "/admin/projects", icon: HiFolder },
  { name: "New Project", href: "/admin/add", icon: HiPlus },
  { name: "Messages", href: "/admin/messages", icon: MessageCircle },
  { name: "Profile", href: "/admin/profile", icon: UserRound },
  { name: "View Profile", href: "/admin/view-profile", icon: Eye },
];

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { user, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile sidebar after route navigation.
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Logout
  const logoutHandler = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  // Current page title
  const currentPage =
    navigation.find((item) =>
      item.href === "/admin"
        ? location.pathname === item.href
        : location.pathname.startsWith(item.href)
    )?.name || "Dashboard";

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--text-primary)]">

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-72
          transform transition-transform duration-300
          lg:hidden
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <Sidebar
          navigation={navigation}
          user={user}
          logoutHandler={logoutHandler}
          onNavigate={() => setSidebarOpen(false)}
        />
      </div>

      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        <Sidebar
          navigation={navigation}
          user={user}
          logoutHandler={logoutHandler}
        />
      </aside>

      {/* Main Content */}
      <div className="flex min-h-screen flex-col lg:pl-64">

        <AdminNavbar
          user={user}
          title={currentPage}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[var(--container-width)]">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-[var(--border-color)] px-6 py-4">
          <p className="text-center text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} LATIFDEV. All rights reserved.
          </p>
        </footer>

      </div>
    </div>
  );
};

export default DashboardLayout;
