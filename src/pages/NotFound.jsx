import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="section container page-top narrow center">
      <h2>This trail does not exist</h2>
      <p className="muted">The page you opened was moved or never existed.</p>
      <Link className="btn btn-dark" to="/">Go to home</Link>
    </section>
  );
}
