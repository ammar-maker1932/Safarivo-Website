import Photo from "./Photo.jsx";
import { rs } from "../data/options.js";

export default function PackageCard({ p, onBook }) {
  return (
    <article className="pcard">
      <Photo src={p.image} wiki={p.wiki} alt={p.title} width={500} className="pcard-photo" />
      <div className="pcard-body">
        <h3>{p.title}</h3>
        <p className="muted">{p.days} days · up to {p.group} travelers</p>
        <p>{p.includes.join(", ")}</p>
        <ol className="itinerary">{p.itinerary.map((s, i) => <li key={i}>{s}</li>)}</ol>
      </div>
      <div className="pcard-side">
        <strong className="price">{rs(p.price)}</strong>
        <span className="muted">per person</span>
        <button className="btn" onClick={() => onBook(p)}>Book this trip</button>
      </div>
    </article>
  );
}
