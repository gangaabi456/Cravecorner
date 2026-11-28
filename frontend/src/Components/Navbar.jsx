import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../Services/AuthContext";
import "../Styles/Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-inner">
        <Link to="/" className="nav-logo" onClick={close}>
          <span className="nav-logo-icon">🍴</span>
          CraveCorner
        </Link>

        <button
          className={`nav-burger ${open ? "is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/menu" onClick={close}>Menu</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          {user ? (
            <>
              <span className="nav-user">Hi, {user.username}</span>
              <button className="nav-logout" onClick={() => { logout(); close(); }}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={close}>Login</NavLink>
              <NavLink to="/signup" onClick={close}>Sign up</NavLink>
            </>
          )}
          <Link to="/menu" className="nav-cta" onClick={close}>Explore Menu</Link>
        </nav>
      </div>
    </header>
  );
}