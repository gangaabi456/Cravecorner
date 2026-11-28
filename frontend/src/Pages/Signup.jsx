import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../Services/api";
import { useAuth } from "../Services/AuthContext";
import "../Styles/Auth.css";

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    if (form.password !== form.confirm) return setError("The two passwords do not match.");

    setBusy(true);
    try {
      const { username, email, password } = form;
      const res = await signupUser({ username, email, password });
      login(res.data);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Could not reach the server. Is Django running?");
      setBusy(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-art" aria-hidden="true">
        <span>🍰</span>
        <p>Join CraveCorner and keep discovering dishes you will love.</p>
      </div>

      <form className="auth-card" onSubmit={submit}>
        <h1>Create your account</h1>
        <p className="auth-sub">It only takes a minute.</p>

        <label>
          Username
          <input name="username" value={form.username} onChange={change} required autoComplete="username" />
        </label>

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={change} required autoComplete="email" />
        </label>

        <label>
          Password
          <div className="auth-pass">
            <input
              name="password"
              type={show ? "text" : "password"}
              value={form.password}
              onChange={change}
              required
              autoComplete="new-password"
            />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>
              {show ? "Hide" : "Show"}
            </button>
          </div>
        </label>

        <label>
          Confirm password
          <input
            name="confirm"
            type={show ? "text" : "password"}
            value={form.confirm}
            onChange={change}
            required
            autoComplete="new-password"
          />
        </label>

        {error && <p className="auth-error" role="alert">{error}</p>}

        <button className="auth-submit" disabled={busy}>{busy ? "Creating…" : "Sign up"}</button>
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </main>
  );
}