import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, AlertCircle } from "lucide-react";
import AssignmentCard from "../../components/AssignmentCard";
import { useAssignments } from "../../hooks/useAssignments";

const FILTERS = ["All", "Active", "Closed"];

function Skeleton() {
  return <div className="animate-pulse bg-light-gray rounded-2xl h-44" />;
}

export default function Assignments() {
  const navigate = useNavigate();
  const { assignments, loading, error } = useAssignments();
  const [filter, setFilter] = useState("All");

  const filtered = assignments.filter((a) => {
    if (filter === "Active") return a.is_published;
    if (filter === "Closed") return !a.is_published;
    return true;
  });

  return (
    <div className="px-5 md:px-8 py-6">

      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary">Assignments</h1>
          <p className="text-xs text-text-muted mt-0.5">
            {loading ? "Loading…" : `${filtered.length} assignment${filtered.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <button
          onClick={() => navigate("/create-assignment")}
          className="flex items-center gap-1.5 text-sm font-bold text-white
            bg-sapphire px-4 py-2.5 rounded-xl hover:bg-sapphire-dark transition-colors shadow-sm"
        >
          <Plus size={16} /> New
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all
              ${filter === f
                ? "bg-sapphire text-white border-sapphire"
                : "bg-card border-border text-text-secondary hover:border-sapphire"}`}>
            {f}
          </button>
        ))}
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-danger-light border border-soft-blush
          rounded-xl px-4 py-3 mb-5">
          <AlertCircle size={14} className="text-danger shrink-0" />
          <p className="text-xs text-danger font-medium">{error}</p>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <Skeleton key={i} />)}
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((a) => (
            <AssignmentCard key={a.id} assignment={a} showCourse />
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && !error && (
        <div className="text-center py-20">
          <p className="font-semibold text-text-primary mb-1">No assignments found</p>
          <p className="text-sm text-text-muted">
            {filter === "All" ? "Create your first assignment." : `No ${filter.toLowerCase()} assignments.`}
          </p>
        </div>
      )}
    </div>
  );
}
