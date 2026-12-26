import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Footer() {
  const { user, logout } = useAuth();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong className="logo">Safarivo</strong>
          <p>Guided trips across Pakistan, from the Karakoram to the Mughal cities.</p>
        </div>
        <div className="footer-col"><span>Explore</span><Link to="/destinations">Destinations</Link><Link to="/packages">Packages</Link></div>
        <div className="footer-col"><span>Company</span><Link to="/about">About</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-col">
          <span>Account</span>
          {user ? (
            <button type="button" className="footer-link-btn" onClick={logout}>Log out</button>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/signup">Sign up</Link>
            </>
          )}
        </div>
      </div>
      <p className="container copy">© {new Date().getFullYear()} Safarivo. Photos from Wikipedia and Wikimedia Commons.</p>
    </footer>
  );
}
