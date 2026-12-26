import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import SectionHead from "../components/SectionHead.jsx";
import DestinationCard from "../components/DestinationCard.jsx";
import { useCollection } from "../hooks/useCollection.js";
import { destinations as seed } from "../data/destinations.js";
import { categories, seasons, budgets, rs } from "../data/options.js";

export default function Destinations() {
  const [params] = useSearchParams();
  const { items, loading } = useCollection("destinations", seed);
  const [f, setF] = useState({
    q: params.get("q") || "", category: params.get("category") || "",
    season: params.get("season") || "", budget: params.get("budget") || "",
  });
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const list = items
    .filter((d) => `${d.name} ${d.region}`.toLowerCase().includes(f.q.toLowerCase()))
    .filter((d) => !f.category || d.category === f.category)
    .filter((d) => !f.season || d.season === f.season)
    .filter((d) => !f.budget || d.price <= Number(f.budget));

  return (
    <section className="section container page-top">
      <SectionHead pill="All destinations" title="Pick the place" aside="Filter by activity, season and budget to find your next trip." />
      <div className="filterbar">
        <label>Destination
          <input name="q" value={f.q} onChange={set} placeholder="Find a spot..." />
        </label>
        <label>Category
          <select name="category" value={f.category} onChange={set}>
            <option value="">Select type</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Price
          <select name="budget" value={f.budget} onChange={set}>
            <option value="">Any budget</option>
            {budgets.map((b) => <option key={b} value={b}>Under {rs(b)}</option>)}
          </select>
        </label>
        <label>Season
          <select name="season" value={f.season} onChange={set}>
            <option value="">Any season</option>
            {seasons.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <button type="button" className="btn btn-dark" onClick={() => setF({ q: "", category: "", season: "", budget: "" })}>Clear</button>
      </div>
      {loading ? <p className="muted">Loading destinations...</p> : list.length === 0 ? (
        <p className="muted">No destinations match these filters. Try clearing one of them.</p>
      ) : (
        <div className="grid">{list.map((d) => <DestinationCard key={d.id} d={d} />)}</div>
      )}
    </section>
  );
}
