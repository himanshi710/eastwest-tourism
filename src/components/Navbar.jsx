import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* ================= LOGO ================= */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <div className="logo-mark">
            <span className="logo-dot"></span>
            <span className="logo-line"></span>
          </div>

          <div className="logo-text">
            <div>
              <span className="logo-east">EAST</span>
              <span className="logo-west">WEST</span>
            </div>

            <small>ESCAPE • INDIA</small>
          </div>
        </Link>


        {/* ================= NAVIGATION ================= */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>

          {/* HOME */}
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>


          {/* EAST INDIA */}
          <Link to="/east-india" onClick={closeMenu}>
            East India
          </Link>


          {/* WEST INDIA */}
          <Link to="/west-india" onClick={closeMenu}>
            West India
          </Link>


          {/* DESTINATIONS */}
          <Link to="/destinations" onClick={closeMenu}>
            Destinations
          </Link>


          {/* ================= MORE ================= */}
          <div
            className={`nav-dropdown ${moreOpen ? "open" : ""}`}
          >

            <button
              className="dropdown-trigger"
              onClick={() => setMoreOpen(!moreOpen)}
            >
              More

              <span className="dropdown-arrow">
                ⌄
              </span>
            </button>


            {/* DROPDOWN MENU */}
            <div className="dropdown-menu">

              {/* PACKAGES */}
              <Link
                to="/packages"
                onClick={closeMenu}
              >
                <span className="drop-icon">
                  ✦
                </span>

                <div>
                  <strong>
                    Packages
                  </strong>

                  <small>
                    Curated journeys
                  </small>
                </div>
              </Link>


              {/* EXPERIENCES */}
              <Link
                to="/experiences"
                onClick={closeMenu}
              >
                <span className="drop-icon">
                  ◈
                </span>

                <div>
                  <strong>
                    Experiences
                  </strong>

                  <small>
                    Travel differently
                  </small>
                </div>
              </Link>


              {/* JOURNAL */}
              <Link
                to="/journal"
                onClick={closeMenu}
              >
                <span className="drop-icon">
                  ✎
                </span>

                <div>
                  <strong>
                    Journal
                  </strong>

                  <small>
                    Stories & inspiration
                  </small>
                </div>
              </Link>


              {/* GALLERY */}
              <Link
                to="/gallery"
                onClick={closeMenu}
              >
                <span className="drop-icon">
                  ▧
                </span>

                <div>
                  <strong>
                    Gallery
                  </strong>

                  <small>
                    Moments of India
                  </small>
                </div>
              </Link>


              {/* ABOUT */}
              <Link
                to="/about"
                onClick={closeMenu}
              >
                <span className="drop-icon">
                  ◎
                </span>

                <div>
                  <strong>
                    About
                  </strong>

                  <small>
                    Our story
                  </small>
                </div>
              </Link>

            </div>
          </div>

        </nav>


        {/* ================= CTA ================= */}
        <Link
          to="/contact"
          className="navbar-btn"
          onClick={closeMenu}
        >
          <span>
            Plan My Trip
          </span>

          <b>
            ↗
          </b>
        </Link>


        {/* ================= MOBILE MENU ================= */}
        <button
          className={`menu-toggle ${
            menuOpen ? "active" : ""
          }`}
          onClick={() => {
            setMenuOpen(!menuOpen);
            setMoreOpen(false);
          }}
          aria-label="Toggle navigation"
        >

          <span></span>
          <span></span>
          <span></span>

        </button>

      </div>
    </header>
  );
};

export default Navbar;