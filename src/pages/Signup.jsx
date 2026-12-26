import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Pill from "../components/Pill.jsx";
import { isFirebaseConfigured } from "../firebase.js";
import { getAuthErrorMessage, useAuth } from "../context/AuthContext.jsx";

export default function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, signup, loginWithGoogle, logout } = useAuth();
  const from = location.state?.from || "/";

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setAuthError("");
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters.";
    if (form.confirm !== form.password) e.confirm = "Passwords do not match.";
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setAuthError("");
    try {
      await signup(form.name, form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setAuthError(getAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setBusy(true);
    setAuthError("");
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setAuthError(getAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  if (!loading && user) {
    return (
      <section className="section container page-top auth-wrap">
        <div className="auth-head">
          <Pill>Signed in</Pill>
          <h2 className="auth-title">You are all set</h2>
          <p className="muted">Signed in as <strong>{user.displayName || user.email}</strong>.</p>
        </div>
        <div className="formbox">
          <p className="muted">You can now book any trip or package with your account details ready.</p>
          <div className="form-actions">
            <Link to="/packages" className="btn btn-dark">Browse packages</Link>
            <button type="button" className="btn btn-outline" onClick={logout}>Log out</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section container page-top auth-wrap">
      <div className="auth-head">
        <Pill>Join Safarivo</Pill>
        <h2 className="auth-title">Create your account</h2>
        <p className="muted">Save your details and book guided trips across Pakistan faster.</p>
      </div>

      <form className="formbox" onSubmit={submit} noValidate>
        {!isFirebaseConfigured && (
          <p className="auth-notice">
            Firebase is not configured yet. Add your project keys to <code>.env</code> to enable authentication.
          </p>
        )}

        <label>Full name
          <input
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={change}
          />
          {errors.name && <small className="error">{errors.name}</small>}
        </label>

        <label>Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={change}
          />
          {errors.email && <small className="error">{errors.email}</small>}
        </label>

        <label>Password
          <div className="pass-field">
            <input
              name="password"
              type={showPass ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 6 characters"
              value={form.password}
              onChange={change}
            />
            <button
              type="button"
              className="pass-toggle"
              onClick={() => setShowPass(!showPass)}
              aria-label={showPass ? "Hide password" : "Show password"}
            >
              {showPass ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && <small className="error">{errors.password}</small>}
        </label>

        <label>Confirm password
          <input
            name="confirm"
            type={showPass ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter your password"
            value={form.confirm}
            onChange={change}
          />
          {errors.confirm && <small className="error">{errors.confirm}</small>}
        </label>

        {authError && <small className="error">{authError}</small>}

        <button className="btn btn-dark" type="submit" disabled={busy}>
          {busy ? "Creating account..." : "Create account"}
        </button>

        <div className="auth-divider"><span>or</span></div>

        <button className="btn btn-outline google-btn" type="button" onClick={handleGoogle} disabled={busy}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"/>
          </svg>
          Continue with Google
        </button>

        <p className="auth-switch muted">
          Already have an account? <Link to="/login" state={{ from }}>Log in</Link>
        </p>
      </form>
    </section>
  );
}
