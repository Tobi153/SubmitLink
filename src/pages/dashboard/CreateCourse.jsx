import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { faBookOpen, faCode, faHashtag } from "@fortawesome/free-solid-svg-icons";
import { ArrowLeft, Check } from "lucide-react";
import InputGroup from "../../components/InputGroup";
import Button from "../../components/Button";
import { createCourse } from "../../services/courseService";
import { useAuth } from "../../context/AuthContext";

const COLORS = ["#4059aa","#7c3aed","#0891b2","#059669","#d97706","#dc2626","#0f172a"];

export default function CreateCourse() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState({ title: "", code: "", units: "", color: COLORS[0] });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handle = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createCourse({
        title: form.title,
        code: form.code,
        units: form.units ? Number(form.units) : null,
        lecturerId: user.id,
      });
      setDone(true);
      setTimeout(() => navigate("/courses"), 1200);
    } catch (err) {
      setError(err.message || "Failed to create course.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-5 text-center">
        <div className="w-16 h-16 bg-success-light rounded-full flex items-center justify-center mb-4">
          <Check size={28} className="text-success" />
        </div>
        <h3 className="text-lg font-bold text-text-primary mb-1">Course created!</h3>
        <p className="text-sm text-text-muted">Redirecting…</p>
      </div>
    );
  }

  return (
    <div className="px-5 md:px-8 py-6">
      <button onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-text-muted hover:text-text-primary mb-6 font-medium">
        <ArrowLeft size={16} /> Back
      </button>

      {/* Two-column on desktop */}
      <div className="max-w-2xl">
        <div className="mb-7">
          <h1 className="text-xl md:text-2xl font-bold text-text-primary mb-1">Create a new course</h1>
          <p className="text-sm text-text-muted">Fill in the details to add a course</p>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputGroup label="Course title" icon1={faBookOpen}
              placeholder="e.g. Data Structures & Algorithms"
              id="title" value={form.title} onChange={handle("title")} required />

            <InputGroup label="Course code" icon1={faCode}
              placeholder="e.g. CSC 301"
              id="code" value={form.code} onChange={handle("code")} required />
          </div>

          <div className="max-w-xs">
            <InputGroup label="Credit units" icon1={faHashtag}
              type="number" placeholder="e.g. 3"
              id="units" value={form.units} onChange={handle("units")}
              hint="Optional." />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-text-primary">Course colour</label>
            <div className="flex gap-3 flex-wrap">
              {COLORS.map((c) => (
                <button key={c} type="button"
                  onClick={() => setForm((f) => ({ ...f, color: c }))}
                  className={`w-9 h-9 rounded-xl transition-all ${
                    form.color === c ? "ring-2 ring-offset-2 ring-sapphire scale-110" : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {error && (
            <div className="bg-danger-light border border-soft-blush rounded-xl px-4 py-3">
              <p className="text-xs text-danger font-medium">{error}</p>
            </div>
          )}

          <div className="pt-2 md:max-w-xs">
            <Button type="submit" fullWidth disabled={loading}>
              {loading ? "Creating…" : "Create Course"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
