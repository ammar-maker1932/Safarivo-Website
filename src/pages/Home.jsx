import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Photo from "../components/Photo.jsx";
import Pill from "../components/Pill.jsx";
import SectionHead from "../components/SectionHead.jsx";
import DestinationCard from "../components/DestinationCard.jsx";
import { useCollection } from "../hooks/useCollection.js";
import { destinations as seed } from "../data/destinations.js";
import { categories, regions, seasons, budgets, rs } from "../data/options.js";

export default function Home() {
  const navigate = useNavigate();
  const { items } = useCollection("destinations", seed);
  const [f, setF] = useState({ category: "", q: "", season: "", budget: "" });
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const explore = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
    navigate(`/destinations?${params.toString()}`);
  };

  return (
    <>
      <section className="hero">
        <Photo wiki="Attabad_Lake" width={1280} tone="linear-gradient(160deg,#16323a,#3b6b73)" alt="Attabad Lake, Hunza" className="hero-photo" />
        <div className="hero-shade" />
        <div className="container hero-copy">
          <h1>Safarivo</h1>
          <p>Travel with intention. Guided trips through Pakistan's mountains, lakes and old cities, all in one place.</p>
        </div>
        <form className="strip" onSubmit={explore}>
          <label>Activity
            <select name="category" value={f.category} onChange={set}>
              <option value="">Any activity</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label>Location
            <select name="q" value={f.q} onChange={set}>
              <option value="">Anywhere in Pakistan</option>
              {regions.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>
          <label>Season
            <select name="season" value={f.season} onChange={set}>
              <option value="">Any season</option>
              {seasons.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Budget
            <select name="budget" value={f.budget} onChange={set}>
              <option value="">Any budget</option>
              {budgets.map((b) => <option key={b} value={b}>Under {rs(b)}</option>)}
            </select>
          </label>
          <button type="submit" className="strip-go">Explore</button>
        </form>
      </section>

      <section className="section container center">
        <div className="trust">
          <span className="chip-white">We are Safarivo</span>
          <span className="chip-white"><b className="star">★</b> 5K+ travelers satisfied</span>
        </div>
        <h2 className="statement">Safarivo means<br />going places</h2>
      </section>

      <section className="section container value">
        <div className="value-copy">
          <Pill>Our value</Pill>
          <h3 className="h3-lg">Not your boring travel agent</h3>
          <p className="muted">We plan relaxed, well-paced trips with local guides and good company.</p>
          <Link to="/contact" className="btn btn-dark">Plan my trip</Link>
        </div>
        <div className="stagger">
          {items.slice(0, 3).map((d) => (
            <Link key={d.id} to={`/destinations/${d.id}`} className="scard">
              <Photo src={d.image} wiki={d.wiki} tone={d.tone} alt={d.name} width={500} className="scard-photo">
                <span className="scard-label">{d.name}</span>
              </Photo>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionHead pill="Popular destinations" title="Pick the place" aside="Great options for solo travelers, couples and groups of friends." />
        <div className="grid">{items.slice(0, 3).map((d) => <DestinationCard key={d.id} d={d} />)}</div>
        <div className="center more"><Link to="/destinations" className="btn btn-dark">See all destinations</Link></div>
      </section>

      <section className="container section">
        <div className="cta">
          <h2>Ready for the north?</h2>
          <p>Tell us your dates and group size. We reply within 24 hours.</p>
          <Link to="/contact" className="btn">Send an inquiry</Link>
        </div>
      </section>
    </>
  );
}
