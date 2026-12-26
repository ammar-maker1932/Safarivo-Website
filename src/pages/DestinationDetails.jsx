import { useParams, Link } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import Pill from "../components/Pill.jsx";
import BookingForm from "../components/BookingForm.jsx";
import { useCollection } from "../hooks/useCollection.js";
import { destinations as seed } from "../data/destinations.js";
import { rs } from "../data/options.js";

export default function DestinationDetails() {
  const { id } = useParams();
  const { items, loading } = useCollection("destinations", seed);
  const d = items.find((x) => x.id === id);

  if (!d) {
    return (
      <section className="section container page-top narrow">
        <h2>{loading ? "Loading..." : "Destination not found"}</h2>
        {!loading && <Link to="/destinations" className="btn btn-dark">Back to destinations</Link>}
      </section>
    );
  }

  return (
    <section className="section container page-top">
      <Photo src={d.image} wiki={d.wiki} tone={d.tone} alt={d.name} width={1280} className="detail-photo">
        <div className="detail-shade" />
        <div className="detail-title"><Pill>{d.region}</Pill><h1>{d.name}</h1></div>
      </Photo>
      <div className="facts">
        <div><span>From</span><strong>{rs(d.price)}</strong></div>
        <div><span>Duration</span><strong>{d.days} days</strong></div>
        <div><span>Best season</span><strong>{d.season}</strong></div>
        <div><span>Rating</span><strong><b className="star">★</b> {d.rating}</strong></div>
      </div>
      <div className="detail-grid">
        <div>
          <h3 className="h3-lg">About {d.name}</h3>
          <p className="lead">{d.description}</p>
          <h3>Highlights</h3>
          <ul className="taglist">{d.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
        <BookingForm trip={d.name} price={d.price} />
      </div>
    </section>
  );
}
