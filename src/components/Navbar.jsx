import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">🎬</span>
          <span>Bioskop</span>
        </Link>

        <button className="menu-toggle" type="button" onClick={() => setOpen((value) => !value)}>
          ☰
        </button>

        <div className={`nav-menu ${open ? "show" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/films" onClick={closeMenu}>Films</NavLink>
          <NavLink to="/jadwal" onClick={closeMenu}>Jadwal</NavLink>
          <NavLink to="/beli-tiket" onClick={closeMenu}>Beli Tiket</NavLink>
          <NavLink to="/my-ticket" onClick={closeMenu}>My Ticket</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
