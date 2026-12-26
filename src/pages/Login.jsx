import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Pill from "../components/Pill.jsx";
import { isFirebaseConfigured } from "../firebase.js";
import { getAuthErrorMessage, useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, login, loginWithGoogle, resetPassword, logout } = useAuth();
  const from = location.state?.from || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setAuthError("");
    setInfo("");
  };

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (!form.password) e.password = "Enter your password.";
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setAuthError("");
    setInfo("");
    try {
      await login(form.email, form.password);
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
    setInfo("");
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setAuthError(getAuthErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async () => {
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setErrors({ ...errors, email: "Enter your email first to reset password." });
      return;
    }
    setBusy(true);
    setAuthError("");
    setInfo("");
    try {
      await resetPassword(form.email);
      setInfo(`Password reset link sent to ${form.email.trim()}.`);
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
          <h2 className="auth-title">Welcome back</h2>
          <p className="muted">Signed in as <strong>{user.displayName || user.email}</strong>.</p>
        </div>
        <div className="formbox">
          <p className="muted">Your name and email are automatically ready whenever you book a trip.</p>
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
        <Pill>Account</Pill>
        <h2 className="auth-title">Log in to Safarivo</h2>
        <p className="muted">Sign in to pre-fill your bookings and manage your upcoming trips.</p>
      </div>

      <form className="formbox" onSubmit={submit} noValidate>
        {!isFirebaseConfigured && (
          <p className="auth-notice">
            Firebase is not configured yet. Add your project keys to <code>.env</code> to enable authentication.
          </p>
        )}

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

        <label>
          <span className="label-row">
            <span>Password</span>
            <button type="button" className="text-btn" onClick={handleReset} disabled={busy}>
              Forgot password?
            </button>
          </span>
          <div className="pass-field">
            <input
              name="password"
              type={showPass ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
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

        {authError && <small className="error">{authError}</small>}
        {info && <small className="success-msg">{info}</small>}

        <button className="btn btn-dark" type="submit" disabled={busy}>
          {busy ? "Logging in..." : "Log in"}
        </button>

        <div className="auth-divider"><span>or</span></div>

        <button className="btn btn-outline google-btn" type="button" onClick={handleGoogle} disabled={busy}>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"/>
          </svg>
          Continue with Google
        </button>

        <p className="auth-switch muted">
          New to Safarivo? <Link to="/signup" state={{ from }}>Create an account</Link>
        </p>
      </form>
    </section>
  );
}
