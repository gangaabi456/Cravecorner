import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../Services/api";
import { useAuth } from "../Services/AuthContext";
import "../Styles/Auth.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await loginUser(form);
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
        <span>🍛</span>
        <p>Good to see you again. Your next favorite bite is waiting.</p>
      </div>

      <form className="auth-card" onSubmit={submit}>
        <h1>Welcome back</h1>
        <p className="auth-sub">Log in to continue.</p>

        <label>
          Username
          <input name="username" value={form.username} onChange={change} required autoComplete="username" />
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
              autoComplete="current-password"
            />
            <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>
              {show ? "Hide" : "Show"}
            </button>
          </div>
        </label>

        {error && <p className="auth-error" role="alert">{error}</p>}

        <button className="auth-submit" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
        <p className="auth-switch">New here? <Link to="/signup">Create an account</Link></p>
      </form>
    </main>
  );
}