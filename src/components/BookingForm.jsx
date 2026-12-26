import { useEffect, useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase.js";
import { rs } from "../data/options.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function BookingForm({ trip = "", price = 0, embedded = false, onClose }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
    date: "",
    travelers: 2,
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      name: prev.name || user.displayName || "",
      email: prev.email || user.email || "",
    }));
  }, [user]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!form.date) e.date = "Choose a travel date.";
    if (Number(form.travelers) < 1) e.travelers = "At least 1 traveler.";
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setFailed(false);
    try {
      const data = {
        trip,
        ...form,
        travelers: Number(form.travelers),
        userId: user?.uid || null,
      };
      if (db) await addDoc(collection(db, "inquiries"), { ...data, createdAt: serverTimestamp() });
      else console.log("Firebase is not set up yet. Inquiry:", data);
      setSent(true);
    } catch (err) {
      console.error(err);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const boxClass = embedded ? "form-fields" : "formbox";

  if (sent) {
    return (
      <div className={boxClass}>
        <h3>Inquiry sent</h3>
        <p className="muted">Thanks, {form.name}. We will email {form.email} within 24 hours.</p>
        {onClose && (
          <button type="button" className="btn btn-dark" onClick={onClose}>Done</button>
        )}
      </div>
    );
  }

  const total = price * Number(form.travelers || 0);
  return (
    <form className={boxClass} onSubmit={submit} noValidate>
      {!embedded && <h3>{trip ? `Book ${trip}` : "Send an inquiry"}</h3>}
      <label>Full name
        <input name="name" value={form.name} onChange={change} placeholder="Your full name" />
        {errors.name && <small className="error">{errors.name}</small>}
      </label>
      <label>Email
        <input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" />
        {errors.email && <small className="error">{errors.email}</small>}
      </label>
      <div className="row">
        <label>Travel date
          <input name="date" type="date" value={form.date} onChange={change} />
          {errors.date && <small className="error">{errors.date}</small>}
        </label>
        <label>Travelers
          <input name="travelers" type="number" min="1" value={form.travelers} onChange={change} />
          {errors.travelers && <small className="error">{errors.travelers}</small>}
        </label>
      </div>
      <label>Notes
        <textarea name="notes" rows="3" value={form.notes} onChange={change} placeholder="Pickup city, room preferences or questions..." />
      </label>
      {total > 0 && <p className="total">Estimated total <strong>{rs(total)}</strong></p>}
      {failed && <small className="error">Could not send. Check your Firebase setup and try again.</small>}
      <div className="form-actions">
        <button className="btn btn-dark" type="submit" disabled={busy}>{busy ? "Sending..." : "Send inquiry"}</button>
        {onClose && (
          <button className="btn btn-outline" type="button" onClick={onClose}>Cancel</button>
        )}
      </div>
    </form>
  );
}
