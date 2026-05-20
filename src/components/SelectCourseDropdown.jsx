import { useState, useRef, useEffect } from "react";
import { ChevronDown, BookOpen } from "lucide-react";

export default function SelectCourseDropdown({ courses, value, onChange, label, required }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const selected = courses.find((c) => c.id === value);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="flex flex-col gap-2 w-full" ref={ref}>
      {label && (
        <label className="text-sm font-semibold text-text-primary">
          {label}
          {required && <span className="text-danger ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border
            bg-card text-sm transition-all duration-200
            ${open
              ? "border-sapphire ring-3 ring-sapphire-light"
              : "border-border hover:border-sapphire"
            }`}
        >
          {selected ? (
            <span className="flex items-center gap-2.5 text-text-primary">
              <span
                className="w-6 h-6 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                style={{ backgroundColor: selected.color }}
              >
                {selected.code.split(" ")[0].slice(0, 3)}
              </span>
              <span className="font-medium">{selected.code} — {selected.title}</span>
            </span>
          ) : (
            <span className="flex items-center gap-2 text-text-muted">
              <BookOpen size={15} /> Select a course
            </span>
          )}
          <ChevronDown
            size={15}
            className={`text-text-muted shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div className="absolute z-50 top-full left-0 right-0 mt-1.5 bg-card border border-border
            rounded-xl shadow-lg overflow-hidden">
            {courses.map((course) => (
              <button
                key={course.id}
                type="button"
                onClick={() => { onChange(course.id); setOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm text-left
                  hover:bg-surface transition-colors
                  ${value === course.id ? "bg-sapphire-light" : ""}`}
              >
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                  style={{ backgroundColor: course.color }}
                >
                  {course.code.split(" ")[0].slice(0, 3)}
                </span>
                <div>
                  <p className="font-semibold text-text-primary text-xs">{course.code}</p>
                  <p className="text-xs text-text-muted">{course.title}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
