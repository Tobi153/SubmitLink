import { useNavigate } from "react-router-dom";
import { Plus, AlertCircle } from "lucide-react";
import CourseCard from "../../components/CourseCard";
import { useCourses } from "../../hooks/useCourses";

function Skeleton() {
  return <div className="animate-pulse bg-light-gray rounded-2xl h-44" />;
}

export default function Courses() {
  const navigate = useNavigate();
  const { courses, loading, error, remove } = useCourses();

  return (
    <div className="px-5 md:px-8 py-6">

      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary">My Courses</h1>
          <p className="text-xs text-text-muted mt-0.5">
            {loading ? "Loading…" : `${courses.length} course${courses.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <button
          onClick={() => navigate("/create-course")}
          className="flex items-center gap-1.5 text-sm font-bold text-white
            bg-sapphire px-4 py-2.5 rounded-xl hover:bg-sapphire-dark transition-colors shadow-sm"
        >
          <Plus size={16} /> New Course
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-danger-light border border-soft-blush
          rounded-xl px-4 py-3 mb-5">
          <AlertCircle size={14} className="text-danger shrink-0" />
          <p className="text-xs text-danger font-medium">{error}</p>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <Skeleton key={i} />)}
        </div>
      )}

      {!loading && courses.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} onDelete={remove} />
          ))}
        </div>
      )}

      {!loading && courses.length === 0 && !error && (
        <div className="text-center py-20">
          <div className="w-14 h-14 bg-sapphire-light rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Plus size={24} className="text-sapphire" />
          </div>
          <p className="font-semibold text-text-primary mb-1">No courses yet</p>
          <p className="text-sm text-text-muted mb-4">Create your first course to get started</p>
          <button onClick={() => navigate("/create-course")}
            className="text-sm font-bold text-sapphire hover:underline">
            Create a course →
          </button>
        </div>
      )}
    </div>
  );
}
