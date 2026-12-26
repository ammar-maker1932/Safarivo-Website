import { Link } from "react-router-dom";
import Photo from "./Photo.jsx";
import { rs } from "../data/options.js";

export default function DestinationCard({ d }) {
  return (
    <Link to={`/destinations/${d.id}`} className="dcard">
      <div className="dcard-top">
        <div><h3>{d.name}</h3><p>{d.region}</p></div>
        <span className="slot"><i />{d.slots} slots left</span>
      </div>
      <Photo src={d.image} wiki={d.wiki} tone={d.tone} alt={d.name} width={500} className="dcard-photo">
        <div className="chips"><span>{rs(d.price)}</span><span>{d.days} days</span><span>{d.season}</span></div>
      </Photo>
      <div className="dcard-foot"><span>{d.category}</span><span><b className="star">★</b> {d.rating}</span></div>
    </Link>
  );
}
