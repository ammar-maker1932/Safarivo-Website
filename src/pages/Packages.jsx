import { useState } from "react";
import SectionHead from "../components/SectionHead.jsx";
import PackageCard from "../components/PackageCard.jsx";
import BookingModal from "../components/BookingModal.jsx";
import { useCollection } from "../hooks/useCollection.js";
import { packages as seed } from "../data/packages.js";

export default function Packages() {
  const { items, loading } = useCollection("packages", seed);
  const [sel, setSel] = useState(null);

  return (
    <section className="section container page-top">
      <SectionHead pill="Tour packages" title="Book a seat" aside="Transport, stays and meals are listed before you book." />
      {loading ? <p className="muted">Loading packages...</p> : (
        <div className="plist">{items.map((p) => <PackageCard key={p.id} p={p} onBook={setSel} />)}</div>
      )}
      <BookingModal trip={sel} onClose={() => setSel(null)} />
    </section>
  );
}
