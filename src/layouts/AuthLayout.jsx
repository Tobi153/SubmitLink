import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row">

      {/* ── Left brand panel (desktop only) ──────────────────────────────── */}
      <div className="hidden md:flex flex-col justify-between w-[420px] lg:w-[480px] shrink-0
        bg-sapphire px-10 py-12">
        <div>
          <div className="flex items-center gap-3 mb-12">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                <path d="M2 13V7.5L8 3l6 4.5V13h-4v-4H6v4H2z" fill="white" />
              </svg>
            </div>
            <span className="font-bold text-white text-xl tracking-tight">submitlink</span>
          </div>

          <h2 className="text-3xl font-bold text-white leading-snug mb-4">
            Collect assignments<br />without the chaos.
          </h2>
          <p className="text-blue-200 text-sm leading-relaxed">
            Create courses, generate submission links, and let students
            upload their work — no student accounts needed.
          </p>
        </div>

        {/* Feature list */}
        <div className="space-y-3">
          {[
            "One link per assignment",
            "No student login required",
            "File uploads via Supabase Storage",
            "Track submissions in real time",
          ].map((f) => (
            <div key={f} className="flex items-center gap-3 text-sm text-blue-100">
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* ── Right form panel ──────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col">
        {/* Mobile logo */}
        <div className="md:hidden px-6 pt-6 pb-2">
          <Link to="/login" className="inline-flex items-center gap-2.5">
            <div className="w-8 h-8 bg-sapphire rounded-xl flex items-center justify-center shadow-sm">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <path d="M2 13V7.5L8 3l6 4.5V13h-4v-4H6v4H2z" fill="white" />
              </svg>
            </div>
            <span className="font-bold text-text-primary text-lg tracking-tight">
              submit<span className="text-sapphire">link</span>
            </span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-sm bg-card rounded-3xl border border-border shadow-sm p-7 md:p-8">
            <Outlet />
          </div>
        </div>

        <p className="text-center text-xs text-text-muted pb-7">
          © {new Date().getFullYear()} SubmitLink · Academic Submission Platform
        </p>
      </div>
    </div>
  );
}
