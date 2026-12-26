import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase.js";

// Loads a Firestore collection. Uses the local sample data until Firestore has documents.
export function useCollection(name, fallback) {
  const [items, setItems] = useState(fallback);
  const [loading, setLoading] = useState(Boolean(db));

  useEffect(() => {
    if (!db) return;
    let alive = true;
    getDocs(collection(db, name))
      .then((snap) => {
        const rows = snap.docs.map((d) => ({ ...d.data(), id: d.id }));
        if (alive && rows.length) setItems(rows);
      })
      .catch((err) => console.error(`Firestore "${name}":`, err))
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [name]);

  return { items, loading };
}
