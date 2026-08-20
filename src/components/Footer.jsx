import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      {/* Top Footer */}
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            EAST<span>WEST</span>
            <small>ESCAPE</small>
          </Link>

          <p>
            Discover the beauty of India from the mystical East
            to the royal West. Travel deeper, explore more and
            create memories that last forever.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="YouTube">▶</a>
          </div>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h3>Explore</h3>

          <Link to="/east-india">East India</Link>
          <Link to="/west-india">West India</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/packages">Tour Packages</Link>
          <Link to="/experiences">Experiences</Link>
        </div>

        {/* Company */}
        <div className="footer-column">
          <h3>Company</h3>

          <Link to="/about">About Us</Link>
          <Link to="/journal">Travel Journal</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h3>Get In Touch</h3>

          <p>
            <span>📍</span>
            New Delhi, India
          </p>

          <p>
            <span>✉</span>
            hello@eastwestescape.com
          </p>

          <p>
            <span>☎</span>
            +91 98765 43210
          </p>

          <Link to="/plan-trip" className="footer-trip-btn">
            Start Your Journey →
          </Link>
        </div>

      </div>

      {/* Newsletter */}
      <div className="footer-newsletter">

        <div>
          <p>TRAVEL INSPIRATION</p>

          <h3>
            Get travel stories
            <span> in your inbox.</span>
          </h3>
        </div>

        <form className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email address"
          />

          <button type="submit">
            Subscribe →
          </button>
        </form>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <p>
          © 2026 EastWest Escape. All rights reserved.
        </p>

        <div>
          <Link to="#">Privacy Policy</Link>
          <Link to="#">Terms & Conditions</Link>
        </div>

      </div>

    </footer>
  );
};

export default Footer;