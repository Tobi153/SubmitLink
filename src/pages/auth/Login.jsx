import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { faEnvelope, faLock, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import InputGroup from "../../components/InputGroup";
import Button from "../../components/Button";
import { signIn } from "../../lib/auth";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handle = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signIn({ email: form.email, password: form.password });
      navigate("/");
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-text-primary mb-1">Welcome back</h2>
        <p className="text-sm text-text-secondary">Sign in to your lecturer account</p>
      </div>

      <form onSubmit={submit} className="flex flex-col gap-5">
        <InputGroup
          label="Email address" icon1={faEnvelope} type="email"
          placeholder="you@university.edu" id="email"
          value={form.email} onChange={handle("email")} required
        />
        <InputGroup
          label="Password" icon1={faLock}
          icon2={showPw ? faEyeSlash : faEye}
          type={showPw ? "text" : "password"}
          placeholder="Enter your password" id="password"
          value={form.password} onChange={handle("password")}
          onClick={() => setShowPw((v) => !v)} required
        />

        {error && (
          <div className="bg-danger-light border border-soft-blush rounded-xl px-4 py-3">
            <p className="text-xs text-danger font-medium">{error}</p>
          </div>
        )}

        <div className="flex justify-end -mt-1">
          <Link to="#" className="text-xs text-sapphire font-semibold hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" fullWidth disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <p className="text-center text-sm text-text-muted mt-6">
        Don&apos;t have an account?{" "}
        <Link to="/signup" className="text-sapphire font-bold hover:underline">Create one</Link>
      </p>
    </div>
  );
}
