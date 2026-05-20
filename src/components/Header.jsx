import { Bell, Search, LogOut } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "../lib/auth";

const pageTitles = {
  "/":                  { title: "Dashboard",        sub: "Good afternoon 👋" },
  "/courses":           { title: "My Courses",        sub: "Manage your courses" },
  "/create-course":     { title: "New Course",        sub: "Add a course" },
  "/assignments":       { title: "All Assignments",   sub: "Across all courses" },
  "/create-assignment": { title: "New Assignment",    sub: "Generate a submission link" },
};

function getMeta(pathname) {
  if (pageTitles[pathname]) return pageTitles[pathname];
  if (pathname.includes("/assignments")) return { title: "Course Assignments", sub: "View & manage" };
  return { title: "SubmitLink", sub: "" };
}

function getInitials(name) {
  if (!name) return "??";
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { lecturer } = useAuth();
  const { title, sub } = getMeta(pathname);

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <header className="bg-card border-b border-border px-5 py-4 flex items-center justify-between sticky top-0 z-30">
      <div>
        <p className="text-xs text-text-muted font-medium">{sub}</p>
        <h1 className="text-lg font-bold text-text-primary leading-tight">{title}</h1>
      </div>

      <div className="flex items-center gap-1.5">
        <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-surface transition-colors text-text-muted hover:text-text-primary">
          <Search size={18} />
        </button>
        <button className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-surface transition-colors text-text-muted hover:text-text-primary relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-sapphire rounded-full border-2 border-card" />
        </button>

        {/* Avatar + sign out */}
        <div className="relative group ml-1">
          <button className="w-9 h-9 rounded-xl bg-sapphire flex items-center justify-center text-white text-sm font-bold">
            {getInitials(lecturer?.full_name)}
          </button>
          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-2 bg-card border border-border rounded-xl shadow-lg
            w-48 py-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto
            transition-all duration-150 z-50">
            {lecturer && (
              <div className="px-4 py-3 border-b border-border">
                <p className="text-xs font-bold text-text-primary truncate">{lecturer.full_name}</p>
                <p className="text-[11px] text-text-muted truncate">{lecturer.email}</p>
              </div>
            )}
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold
                text-danger hover:bg-danger-light transition-colors"
            >
              <LogOut size={13} /> Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
