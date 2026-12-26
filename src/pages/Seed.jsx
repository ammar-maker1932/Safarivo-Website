import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase.js";
import { destinations } from "../data/destinations.js";
import { packages } from "../data/packages.js";

export default function Seed() {
  const [status, setStatus] = useState("");

  const upload = async () => {
    if (!db) return setStatus("Firebase is not set up. Fill in the .env file and restart npm run dev.");
    setStatus("Uploading...");
    try {
      for (const d of destinations) await setDoc(doc(db, "destinations", d.id), d);
      for (const p of packages) await setDoc(doc(db, "packages", p.id), p);
      setStatus(`Done. Uploaded ${destinations.length} destinations and ${packages.length} packages.`);
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  };

  return (
    <section className="section container page-top narrow">
      <h2>Upload sample data</h2>
      <p className="muted">Sends the sample destinations and packages to your Firestore database. Run it once, then edit the data in the Firebase console.</p>
      <button className="btn btn-dark" onClick={upload}>Upload to Firestore</button>
      {status && <p className="status">{status}</p>}
    </section>
  );
}
