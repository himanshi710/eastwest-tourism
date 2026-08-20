import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">

      <div className="hero-bg"></div>
      <div className="hero-overlay"></div>

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-tag">
            <span></span>
            DISCOVER • EXPLORE • ESCAPE
          </div>

          <h1>
            Your Journey
            <br />
            <strong>Begins Here.</strong>
          </h1>

          <p>
            Explore the vibrant soul of East India and the royal
            charm of the West. Discover extraordinary places,
            unforgettable experiences and journeys made for you.
          </p>

          <div className="hero-actions">

            <Link to="/destinations" className="hero-primary-btn">
              Explore Destinations
              <span>↗</span>
            </Link>

            <Link to="/plan-trip" className="hero-outline-btn">
              Plan Your Trip
            </Link>

          </div>

          <div className="hero-stats">

            <div className="hero-stat">
              <strong>50+</strong>
              <span>Destinations</span>
            </div>

            <div className="hero-divider"></div>

            <div className="hero-stat">
              <strong>100+</strong>
              <span>Experiences</span>
            </div>

            <div className="hero-divider"></div>

            <div className="hero-stat">
              <strong>10K+</strong>
              <span>Happy Travelers</span>
            </div>

          </div>

        </div>

      </div>

      <div className="hero-bottom">

        <div className="hero-location">
          <span>✦</span>
          EAST TO WEST • INDIA
        </div>

        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-arrow">↓</div>
        </div>

      </div>

    </section>
  );
};

export default Hero;