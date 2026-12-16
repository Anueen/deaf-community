import { PERMISSIONS } from "../config/permissions";
import { NavLink } from "react-router-dom";

import {
  FiGrid,
  FiFileText,
  FiCalendar,
  FiGlobe,
  FiUsers,
  FiUploadCloud,
  FiLink,
  FiImage,
  FiSearch,
  FiSettings,
  FiLogOut,
  FiX,
  FiShield,
} from "react-icons/fi";

import { FaHands } from "react-icons/fa";

import { useAuth } from "../context/auth";

import { hasPermission, getRoleLabel } from "../config/permissions";

const menu = [
  {
    name: "Dashboard",
    path: "/",
    icon: FiGrid,
    permission: "dashboard",
  },
  {
    name: "Blog Posts",
    path: "/blogs",
    icon: FiFileText,
    permission: "blogs",
  },
  {
    name: "Events",
    path: "/events",
    icon: FiCalendar,
    permission: "events",
  },
  {
    name: "Sign Languages",
    path: "/languages",
    icon: FiGlobe,
    permission: "languages",
  },
  {
    name: "Team Members",
    path: "/team",
    icon: FiUsers,
    permission: "team",
  },
  {
    name: "Community Links",
    path: "/community",
    icon: FiLink,
    permission: "community",
  },
  {
    name: "Media Library",
    path: "/media",
    icon: FiImage,
    permission: "media",
  },
  {
    name: "SEO Settings",
    path: "/seo",
    icon: FiSearch,
    permission: "seo",
  },
  {
    name: "User Management",
    path: "/users",
    icon: FiShield,
    permission: "users",
  },
  {
    label: "Publishing",
    path: "/publishing",
    icon: FiUploadCloud,
    permission: PERMISSIONS.PUBLISHING,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: FiSettings,
    permission: "settings",
  },
];

export default function AdminSidebar({ open, onClose }) {
  const { admin, logout } = useAuth();

  const visibleMenu = menu.filter((item) => hasPermission(admin, item.permission));

  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64
          flex-col bg-[#171329] text-white
          transition-transform lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
          ${open ? "visible" : "invisible lg:visible"}`}
      >
        {/* Branding */}

        <div className="flex items-center gap-3 border-b border-white/10 p-5">
          <div className="rounded-xl bg-violet-600 p-3">
            <FaHands aria-hidden="true" />
          </div>

          <div>
            <p className="font-bold">deafcommunity.</p>

            <p className="text-xs text-violet-300">Admin Workspace</p>
          </div>

          <button onClick={onClose} aria-label="Close sidebar" className="ml-auto lg:hidden">
            <FiX size={20} />
          </button>
        </div>

        {/* Account Information */}

        <div className="border-b border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-600/20 font-bold text-violet-300">
              {admin?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{admin?.name || "User"}</p>

              <p className="mt-1 text-xs text-violet-300">{getRoleLabel(admin?.role)}</p>
            </div>
          </div>
        </div>

        {/* Permission-Based Navigation */}

        <nav aria-label="Admin navigation" className="flex-1 space-y-1 overflow-y-auto p-4">
          {visibleMenu.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3
                  text-sm font-medium transition
                  ${
                    isActive
                      ? "bg-violet-600 text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`
              }
            >
              <Icon size={18} aria-hidden="true" />

              {name}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}

        <div className="border-t border-white/10 p-4">
          <button
            onClick={() =>
              logout().catch(() => {
                alert("Logout failed. Please try again.");
              })
            }
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-300 hover:bg-red-500/10"
          >
            <FiLogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
