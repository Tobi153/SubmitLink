import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, ClipboardList,
  Plus, LogOut, ChevronRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { signOut } from "../lib/auth";

const navItems = [
  { to: "/",            label: "Dashboard",    icon: LayoutDashboard, exact: true },
  { to: "/courses",     label: "Courses",      icon: BookOpen },
  { to: "/assignments", label: "Assignments",  icon: ClipboardList },
];

function getInitials(name) {
  if (!name) return "??";
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

// ── Shared nav link styles ────────────────────────────────────────────────────
function SideNavLink({ to, label, icon: Icon, exact }) {
  return (
    <NavLink
      to={to}
      end={exact}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
        ${isActive
          ? "bg-sapphire text-white shadow-sm"
          : "text-text-secondary hover:bg-ghost-white hover:text-text-primary"
        }`
      }
    >
      <Icon size={18} />
      {label}
    </NavLink>
  );
}

export default function DashboardLayout() {
  const navigate   = useNavigate();
  const { lecturer } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-surface flex">

      {/* ── Desktop / Tablet Sidebar (hidden on mobile) ─────────────────────── */}
      <aside className="hidden md:flex flex-col w-60 lg:w-64 shrink-0 bg-card border-r border-border
        fixed top-0 left-0 h-screen z-40">

        {/* Logo */}
        <div className="px-5 pt-6 pb-4 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-sapphire rounded-xl flex items-center justify-center shrink-0">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <path d="M2 13V7.5L8 3l6 4.5V13h-4v-4H6v4H2z" fill="white" />
              </svg>
            </div>
            <span className="font-bold text-text-primary text-lg tracking-tight">
              submit<span className="text-sapphire">link</span>
            </span>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
          {navItems.map((item) => (
            <SideNavLink key={item.to} {...item} />
          ))}

          {/* Divider + quick create */}
          <div className="my-3 border-t border-border" />
          <button
            onClick={() => navigate("/create-assignment")}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold
              text-sapphire bg-sapphire-light hover:bg-ghost-white transition-all w-full"
          >
            <Plus size={18} />
            New Assignment
          </button>
          <button
            onClick={() => navigate("/create-course")}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
              text-text-secondary hover:bg-ghost-white hover:text-text-primary transition-all w-full"
          >
            <BookOpen size={18} />
            New Course
          </button>
        </nav>

        {/* Lecturer profile + sign out */}
        <div className="px-3 pb-5 pt-3 border-t border-border">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl">
            <div className="w-9 h-9 rounded-xl bg-sapphire flex items-center justify-center
              text-white text-sm font-bold shrink-0">
              {getInitials(lecturer?.full_name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-text-primary truncate">
                {lecturer?.full_name ?? "Lecturer"}
              </p>
              <p className="text-[11px] text-text-muted truncate">
                {lecturer?.institution ?? lecturer?.department ?? ""}
              </p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="mt-1 w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold
              text-danger hover:bg-danger-light transition-colors"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>

      {/* ── Main content area ────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col md:ml-60 lg:ml-64 min-w-0">

        {/* ── Mobile top header (visible on mobile only) ───────────────────── */}
        <header className="md:hidden bg-card border-b border-border px-5 py-4
          flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-sapphire rounded-lg flex items-center justify-center shrink-0">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path d="M2 13V7.5L8 3l6 4.5V13h-4v-4H6v4H2z" fill="white" />
              </svg>
            </div>
            <span className="font-bold text-text-primary tracking-tight">
              submit<span className="text-sapphire">link</span>
            </span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-sapphire flex items-center justify-center
            text-white text-xs font-bold">
            {getInitials(lecturer?.full_name)}
          </div>
        </header>

        {/* ── Desktop page header ──────────────────────────────────────────── */}
        <header className="hidden md:flex bg-card border-b border-border px-8 py-4
          items-center justify-between sticky top-0 z-30">
          <div>
            <p className="text-xs text-text-muted font-medium">
              {getGreeting()}, {lecturer?.full_name?.split(" ")[0] ?? "Lecturer"} 👋
            </p>
          </div>
          <button
            onClick={() => navigate("/create-assignment")}
            className="flex items-center gap-2 bg-sapphire text-white text-sm font-semibold
              px-4 py-2.5 rounded-xl hover:bg-sapphire-dark transition-all shadow-sm"
          >
            <Plus size={16} /> New Assignment
          </button>
        </header>

        {/* ── Page content ────────────────────────────────────────────────── */}
        <main className="flex-1 overflow-y-auto pb-24 md:pb-8">
          <div className="max-w-5xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* ── Mobile bottom navigation ─────────────────────────────────────── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-40">
        <div className="flex items-center justify-around px-2 py-1.5">
          {navItems.map(({ to, label, icon: Icon, exact }) => (
            <NavLink
              key={to}
              to={to}
              end={exact}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-colors
                ${isActive ? "text-sapphire" : "text-text-muted"}`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`w-10 h-10 flex items-center justify-center rounded-xl
                    ${isActive ? "bg-sapphire-light" : ""}`}>
                    <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                  </div>
                  <span className={`text-[10px] ${isActive ? "font-bold" : "font-medium"}`}>
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}

          {/* FAB */}
          <button
            onClick={() => navigate("/create-assignment")}
            className="flex flex-col items-center gap-0.5 px-4 py-2"
          >
            <div className="w-10 h-10 flex items-center justify-center rounded-xl
              bg-sapphire text-white shadow-md active:scale-95 transition-transform">
              <Plus size={20} />
            </div>
            <span className="text-[10px] font-medium text-text-muted">New</span>
          </button>
        </div>
      </nav>

    </div>
  );
}
