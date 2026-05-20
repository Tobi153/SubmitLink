import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  faUser, faEnvelope, faLock, faEye, faEyeSlash, faBuilding,
} from "@fortawesome/free-solid-svg-icons";
import InputGroup from "../../components/InputGroup";
import Button from "../../components/Button";
import { signUp } from "../../lib/auth";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    institution: "",
    department: "",
    email: "",
    password: "",
  });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handle = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await signUp({
        email: form.email,
        password: form.password,
        fullName: form.name,
        institution: form.institution,  // → lecturers.institution
        department: form.department,    // → lecturers.department
      });
      navigate("/");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-text-primary mb-1">Create account</h2>
        <p className="text-sm text-text-secondary">Set up your lecturer account on SubmitLink</p>
      </div>

      <form onSubmit={submit} className="flex flex-col gap-5">
        <InputGroup
          label="Full name" icon1={faUser}
          placeholder="Dr. Amara Okafor"
          id="name" value={form.name} onChange={handle("name")} required
        />

        <InputGroup
          label="Institution" icon1={faBuilding}
          placeholder="e.g. University of Lagos"
          id="institution" value={form.institution} onChange={handle("institution")}
          hint="The university or school you teach at."
        />

        <InputGroup
          label="Department" icon1={faBuilding}
          placeholder="e.g. Computer Science"
          id="department" value={form.department} onChange={handle("department")}
          hint="Your academic department (optional)."
        />

        <InputGroup
          label="Email address" icon1={faEnvelope} type="email"
          placeholder="you@university.edu" id="email"
          value={form.email} onChange={handle("email")} required
        />

        <InputGroup
          label="Password" icon1={faLock}
          icon2={showPw ? faEyeSlash : faEye}
          type={showPw ? "text" : "password"}
          placeholder="At least 6 characters" id="password"
          value={form.password} onChange={handle("password")}
          onClick={() => setShowPw((v) => !v)} required
        />

        {error && (
          <div className="bg-danger-light border border-soft-blush rounded-xl px-4 py-3">
            <p className="text-xs text-danger font-medium">{error}</p>
          </div>
        )}

        <Button type="submit" fullWidth disabled={loading} className="mt-1">
          {loading ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <p className="text-center text-sm text-text-muted mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-sapphire font-bold hover:underline">Sign in</Link>
      </p>
    </div>
  );
}
