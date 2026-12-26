import SectionHead from "../components/SectionHead.jsx";
import Photo from "../components/Photo.jsx";

const stats = [["5K+", "Happy travelers"], ["40+", "Local guides"], ["12", "Max group size"]];

export default function About() {
  return (
    <section className="section container page-top">
      <SectionHead pill="About us" title="We plan the trips we would want to take" />
      <div className="about-grid">
        <Photo wiki="Karakoram" width={960} tone="linear-gradient(135deg,#34495e,#a7b8c8)" alt="Karakoram range" className="about-photo" />
        <div>
          <p className="lead">Safarivo started with friends who kept being asked how to plan a trip to the north. Today a team of local guides and planners does it for hundreds of travelers a year.</p>
          <p className="muted">Replace this text with your own story, team and mission.</p>
          <div className="stats">
            {stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
