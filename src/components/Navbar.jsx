import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const links = [["/", "Home"], ["/destinations", "Destinations"], ["/packages", "Packages"], ["/about", "About"], ["/contact", "Contact"]];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!profileOpen) return;
    const onPointerDown = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setProfileOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [profileOpen]);

  const close = () => {
    setOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    close();
    navigate("/");
  };

  const solid = scrolled || pathname !== "/" || open;
  const userLabel = user?.displayName || user?.email?.split("@")[0] || "Profile";
  const userInitial = userLabel.trim().charAt(0).toUpperCase();

  return (
    <header className={`navbar ${solid ? "solid" : ""}`}>
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={close}>Safarivo</Link>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={close}>{label}</NavLink>
          ))}
          {user ? (
            <div className="mobile-only mobile-profile">
              <button
                type="button"
                className="mobile-profile-btn"
                aria-expanded={profileOpen}
                onClick={() => setProfileOpen((v) => !v)}
              >
                <span>{userLabel}</span>
                <span className={`nav-caret ${profileOpen ? "open" : ""}`} aria-hidden="true">▾</span>
              </button>
              {profileOpen && (
                <div className="mobile-profile-sub">
                  {user.email && <span className="mobile-profile-email">{user.email}</span>}
                  <button type="button" className="mobile-logout" onClick={handleLogout}>
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <NavLink to="/login" className="mobile-only" onClick={close}>Log in</NavLink>
              <NavLink to="/signup" className="mobile-only" onClick={close}>Sign up</NavLink>
            </>
          )}
        </nav>

        <div className="nav-actions">
          {user ? (
            <div className="nav-profile" ref={profileRef}>
              <button
                type="button"
                className="nav-auth-btn nav-profile-btn"
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                onClick={() => setProfileOpen((v) => !v)}
                title={user.email}
              >
                <span className="nav-avatar" aria-hidden="true">{userInitial}</span>
                <span className="nav-user">{userLabel}</span>
                <span className={`nav-caret ${profileOpen ? "open" : ""}`} aria-hidden="true">▾</span>
              </button>
              {profileOpen && (
                <div className="nav-dropdown" role="menu">
                  <div className="nav-dropdown-head">
                    <strong>{user.displayName || userLabel}</strong>
                    {user.email && <span>{user.email}</span>}
                  </div>
                  <button
                    type="button"
                    className="nav-dropdown-item danger"
                    role="menuitem"
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-auth-link">Log in</Link>
              <Link to="/signup" className="nav-auth-btn">Sign up</Link>
            </>
          )}
          <Link to="/packages" className="btn btn-sm nav-cta">Book a seat</Link>
        </div>

        <button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>
    </header>
  );
}
