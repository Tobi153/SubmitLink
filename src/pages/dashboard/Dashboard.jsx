import { useNavigate } from "react-router-dom";
import { BookOpen, ClipboardList, CheckCircle2, Plus, ArrowRight, TrendingUp } from "lucide-react";
import InfoCard from "../../components/InfoCard";
import AssignmentCard from "../../components/AssignmentCard";
import { useAuth } from "../../context/AuthContext";
import { useCourses } from "../../hooks/useCourses";
import { useAssignments } from "../../hooks/useAssignments";

function Skeleton({ className = "" }) {
  return <div className={`animate-pulse bg-light-gray rounded-2xl ${className}`} />;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { lecturer } = useAuth();
  const { courses, loading: cLoading } = useCourses();
  const { assignments, loading: aLoading } = useAssignments();

  const loading = cLoading || aLoading;
  const active  = assignments.filter((a) => a.is_published);
  const totalSubmissions = assignments.reduce((s, a) => s + (a.submissionCount ?? 0), 0);

  return (
    <div className="px-5 md:px-8 py-6 space-y-8">

      {/* Page title — visible on desktop (mobile gets it in the sidebar header) */}
      <div className="hidden md:block">
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-sm text-text-muted mt-0.5">
          {lecturer?.institution ?? "Overview of your courses and assignments"}
        </p>
      </div>

      {/* ── Stats grid ──────────────────────────────────────────────────── */}
      <section>
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-28" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            <InfoCard label="Courses"     value={courses.length}     icon={BookOpen}      color="blue"   trend="This semester" />
            <InfoCard label="Assignments" value={assignments.length}  icon={ClipboardList} color="purple" trend={`${active.length} active`} />
            <InfoCard label="Submissions" value={totalSubmissions}    icon={CheckCircle2}  color="green"  trend="Total received" />
            <InfoCard label="Active"      value={active.length}       icon={TrendingUp}    color="amber"  trend="Published now" />
          </div>
        )}
      </section>

      {/* ── Quick actions ────────────────────────────────────────────────── */}
      <section>
        <h2 className="text-sm font-bold text-text-primary mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => navigate("/create-assignment")}
            className="bg-sapphire rounded-2xl p-4 flex flex-col gap-2 text-left
              hover:bg-sapphire-dark shadow-sm transition-all active:scale-[0.98]"
          >
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <Plus size={17} className="text-white" />
            </div>
            <p className="text-sm font-semibold text-white">New Assignment</p>
            <p className="text-xs text-blue-200 leading-tight">Generate a link</p>
          </button>

          <button
            onClick={() => navigate("/create-course")}
            className="bg-card border border-border rounded-2xl p-4 flex flex-col gap-2 text-left
              hover:border-sapphire hover:shadow-sm transition-all active:scale-[0.98]"
          >
            <div className="w-9 h-9 bg-sapphire-light rounded-xl flex items-center justify-center">
              <BookOpen size={17} className="text-sapphire" />
            </div>
            <p className="text-sm font-semibold text-text-primary">New Course</p>
            <p className="text-xs text-text-muted leading-tight">Add a course</p>
          </button>

          <button
            onClick={() => navigate("/courses")}
            className="bg-card border border-border rounded-2xl p-4 flex flex-col gap-2 text-left
              hover:border-sapphire hover:shadow-sm transition-all active:scale-[0.98]"
          >
            <div className="w-9 h-9 bg-purple-50 rounded-xl flex items-center justify-center">
              <ClipboardList size={17} className="text-purple-600" />
            </div>
            <p className="text-sm font-semibold text-text-primary">My Courses</p>
            <p className="text-xs text-text-muted leading-tight">View all courses</p>
          </button>

          <button
            onClick={() => navigate("/assignments")}
            className="bg-card border border-border rounded-2xl p-4 flex flex-col gap-2 text-left
              hover:border-sapphire hover:shadow-sm transition-all active:scale-[0.98]"
          >
            <div className="w-9 h-9 bg-success-light rounded-xl flex items-center justify-center">
              <CheckCircle2 size={17} className="text-success" />
            </div>
            <p className="text-sm font-semibold text-text-primary">Assignments</p>
            <p className="text-xs text-text-muted leading-tight">All assignments</p>
          </button>
        </div>
      </section>

      {/* ── Active assignments ───────────────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-text-primary">Active Assignments</h2>
          <button
            onClick={() => navigate("/assignments")}
            className="flex items-center gap-1 text-xs text-sapphire font-bold hover:underline"
          >
            View all <ArrowRight size={13} />
          </button>
        </div>

        {aLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-44" />)}
          </div>
        ) : active.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-8 text-center">
            <p className="text-sm text-text-muted">No active assignments yet.</p>
            <button onClick={() => navigate("/create-assignment")}
              className="text-xs text-sapphire font-bold mt-2 hover:underline">
              Create one →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {active.slice(0, 6).map((a) => (
              <AssignmentCard key={a.id} assignment={a} showCourse />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
