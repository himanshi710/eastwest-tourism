import { Link } from "react-router-dom";
import DestinationCard from "../components/DestinationCard";
import "./EastIndia.css";

const EastIndia = () => {
  const destinations = [
    {
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85",
      region: "WEST BENGAL",
      location: "West Bengal",
      title: "Kolkata",
      description:
        "Discover grand colonial streets, artistic culture, historic landmarks and the timeless soul of the City of Joy.",
      link: "/destinations",
    },
    {
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85",
      region: "ODISHA",
      location: "Odisha",
      title: "Puri",
      description:
        "Experience sacred temples, golden beaches, coastal sunsets and the spiritual charm of India's eastern coast.",
      link: "/destinations",
    },
    {
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
      region: "SIKKIM",
      location: "Sikkim",
      title: "Gangtok",
      description:
        "Escape into misty mountain roads, peaceful monasteries and breathtaking Himalayan landscapes.",
      link: "/destinations",
    },
  ];

  return (
    <main className="east-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="east-hero">

        <div className="east-hero-image">
  <img
    src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=90"
    alt="East India Mountains"
  />
</div>

        <div className="east-hero-overlay"></div>

        <div className="east-hero-content">

          <span className="east-eyebrow">
            <span></span>
            EAST INDIA
            <span></span>
          </span>

          <h1>
            Where <em>Stories</em>
            <br />
            Meet The Mountains
          </h1>

          <p>
            Wander through misty mountains, ancient monasteries,
            lush valleys and timeless cultures across Eastern India.
          </p>

          <div className="east-hero-buttons">

            <Link
              to="/destinations"
              className="east-primary-btn"
            >
              Explore East India
              <span>↗</span>
            </Link>

            <Link
              to="/contact"
              className="east-outline-btn"
            >
              Plan Your Journey
            </Link>

          </div>

        </div>

        <div className="east-hero-number">
          <span>01</span>
          <small>REGION</small>
        </div>

        <div className="east-scroll">
          <span></span>
          SCROLL TO EXPLORE
        </div>

      </section>


      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="east-intro">

        <div className="east-intro-top">

          <span className="east-section-label">
            THE EASTERN SOUL
          </span>

          <span className="east-intro-number">
            01 / 04
          </span>

        </div>

        <div className="east-intro-grid">

          <h2>
            A land of
            <br />
            <em>quiet wonders.</em>
          </h2>

          <div className="east-intro-text">

            <p>
              East India is a journey through contrasts — from
              Himalayan peaks and emerald valleys to ancient
              temples, colonial cities and untouched forests.
            </p>

            <p>
              Every destination carries its own rhythm,
              traditions and stories waiting to be discovered.
            </p>

            <Link
              to="/destinations"
              className="east-text-link"
            >
              Discover the region
              <span>↗</span>
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          DESTINATIONS
      ===================================================== */}

      <section className="east-destinations">

        <div className="east-destination-heading">

          <div>

            <span className="east-section-label">
              PLACES TO WANDER
            </span>

            <h2>
              Discover
              <br />
              <em>East India</em>
            </h2>

          </div>

          <p>
            From vibrant cities to peaceful mountain escapes,
            explore the destinations that make Eastern India
            unforgettable.
          </p>

        </div>


        <div className="east-destination-grid">

          {destinations.map((destination, index) => (
            <div
              className={`east-destination-item east-item-${index + 1}`}
              key={destination.title}
            >
              <DestinationCard {...destination} />
            </div>
          ))}

        </div>

      </section>


      {/* =====================================================
          EXPERIENCE STRIP
      ===================================================== */}

      <section className="east-experience">

        <div className="east-experience-image">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85"
            alt="Himalayan landscape"
          />
        </div>

        <div className="east-experience-overlay"></div>

        <div className="east-experience-content">

          <span className="east-section-label light">
            GO BEYOND THE ORDINARY
          </span>

          <h2>
            Wake up
            <br />
            <em>above the clouds.</em>
          </h2>

          <p>
            Trek through Himalayan landscapes, discover
            hidden monasteries and experience the slower,
            quieter side of India.
          </p>

          <Link
            to="/experiences"
            className="east-experience-btn"
          >
            Explore Experiences
            <span>→</span>
          </Link>

        </div>

        <div className="east-experience-badge">
          <span>EXPERIENCE</span>
          <strong>HIMALAYAN<br />ESCAPE</strong>
        </div>

      </section>


      {/* =====================================================
          TRAVEL STORIES
      ===================================================== */}

      <section className="east-stories">

        <div className="east-stories-heading">

          <span className="east-section-label">
            TRAVEL SLOWLY
          </span>

          <h2>
            Let the journey
            <br />
            <em>tell the story.</em>
          </h2>

        </div>


        <div className="east-story-grid">

          <article className="east-story-card">

            <span>01</span>

            <h3>
              Culture
            </h3>

            <p>
              Walk through centuries-old traditions,
              festivals and living heritage.
            </p>

          </article>


          <article className="east-story-card">

            <span>02</span>

            <h3>
              Mountains
            </h3>

            <p>
              Follow winding roads into misty Himalayan
              landscapes and peaceful valleys.
            </p>

          </article>


          <article className="east-story-card">

            <span>03</span>

            <h3>
              Flavours
            </h3>

            <p>
              Taste regional dishes, local recipes and
              flavours shaped by generations.
            </p>

          </article>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="east-final-cta">

        <div className="east-final-circle"></div>

        <div className="east-final-content">

          <span className="east-section-label light">
            YOUR NEXT CHAPTER
          </span>

          <h2>
            The East
            <br />
            is waiting.
          </h2>

          <p>
            Choose a destination. Take the long way.
            Make memories worth keeping.
          </p>

          <Link
            to="/contact"
            className="east-final-btn"
          >
            Plan My Journey
            <span>↗</span>
          </Link>

        </div>

      </section>

    </main>
  );
};

export default EastIndia;