import { Link } from "react-router-dom";
import "./Experiences.css";

const Experiences = () => {
  const experiences = [
    {
      number: "01",
      category: "ADVENTURE",
      title: "Chase the Mountains",
      description:
        "Walk through misty hills, discover hidden valleys and wake up to breathtaking Himalayan views.",
      location: "Sikkim • Meghalaya • Darjeeling",
      image:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=90",
    },
    {
      number: "02",
      category: "HERITAGE",
      title: "Live Like Royalty",
      description:
        "Step into magnificent forts, elegant palaces and heritage stays that bring India's royal history to life.",
      location: "Rajasthan • Udaipur • Jodhpur",
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=90",
    },
    {
      number: "03",
      category: "BEACH ESCAPE",
      title: "Find Your Coast",
      description:
        "Slow down beside turquoise waters, golden beaches and peaceful coastal landscapes.",
      location: "Goa • Konkan • Odisha",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1600&q=90",
    },
    {
      number: "04",
      category: "DESERT",
      title: "Into the Golden Sands",
      description:
        "Ride through golden dunes, enjoy traditional music and watch the desert sky turn magical at sunset.",
      location: "Jaisalmer • Thar Desert",
      image:
        "https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=1600&q=90",
    },
    {
      number: "05",
      category: "CULTURE",
      title: "Meet the Soul of India",
      description:
        "Discover local traditions, colorful festivals, ancient temples and stories passed through generations.",
      location: "East India • West India",
      image:
        "https://images.unsplash.com/photo-1602640406782-6f5b7c4a6a16?auto=format&fit=crop&w=1600&q=90",
    },
    {
      number: "06",
      category: "FOOD",
      title: "Taste the Journey",
      description:
        "From spicy street food to royal kitchens, experience India's incredible diversity through its flavors.",
      location: "Across East & West India",
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1600&q=90",
    },
    {
      number: "07",
      category: "WILDLIFE",
      title: "Into the Wild",
      description:
        "Follow forest trails, listen to the sounds of nature and discover India's incredible wildlife.",
      location: "Assam • Odisha • Rajasthan",
      image:
        "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=90",
    },
    {
      number: "08",
      category: "SLOW TRAVEL",
      title: "Take the Scenic Route",
      description:
        "Leave the rush behind and experience quiet villages, beautiful landscapes and meaningful local moments.",
      location: "Kerala • Sikkim • Konkan",
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=90",
    },
  ];

  const highlights = [
    {
      number: "01",
      icon: "◒",
      title: "Mountain Escapes",
      text: "Fresh air, quiet trails and unforgettable Himalayan landscapes.",
    },
    {
      number: "02",
      icon: "◇",
      title: "Royal Stories",
      text: "Walk through centuries of history, palaces and magnificent forts.",
    },
    {
      number: "03",
      icon: "≈",
      title: "Coastal Moments",
      text: "Sunsets, beaches and slow days beside the sea.",
    },
    {
      number: "04",
      icon: "✦",
      title: "Local Flavours",
      text: "Discover authentic tastes and culinary traditions.",
    },
  ];

  return (
    <main className="experiences-page">

      {/* HERO */}
      <section className="experiences-hero">

        <div className="experiences-hero-bg"></div>
        <div className="experiences-hero-overlay"></div>

        <div className="experiences-hero-top">
          <span>EASTWEST ESCAPE</span>
          <span>EXPERIENCES / 2026</span>
        </div>

        <div className="experiences-hero-content">

          <div className="experiences-hero-number">
            01 — 08
          </div>

          <span className="experiences-label">
            BEYOND DESTINATIONS
          </span>

          <h1>
            Travel
            <br />
            <em>is the</em>
            <br />
            Experience.
          </h1>

          <div className="experiences-hero-bottom">

            <p>
              Don't just visit a place.
              <br />
              Feel it. Taste it. Live it.
            </p>

            <a href="#experience-list">
              EXPLORE
              <span>↓</span>
            </a>

          </div>

        </div>

      </section>


      {/* INTRO */}
      <section className="experiences-intro">

        <div className="experiences-container">

          <div className="experiences-intro-grid">

            <div className="experiences-intro-index">
              <span>EW / 01</span>

              <div className="intro-line"></div>

              <p>
                CURATED
                <br />
                MOMENTS
              </p>
            </div>

            <div className="experiences-intro-content">

              <span className="experience-section-label">
                EXPERIENCE EAST × WEST
              </span>

              <h2>
                Moments That
                <br />
                <em>Stay With You.</em>
              </h2>

              <div className="intro-description">

                <p>
                  The best journeys are not measured by the
                  number of places you visit, but by the moments
                  you collect along the way.
                </p>

                <p>
                  From Himalayan mornings to desert sunsets,
                  EastWest Escape brings you closer to the
                  experiences that make India unforgettable.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* EXPERIENCE LIST */}
      <section
        className="experience-list"
        id="experience-list"
      >

        <div className="experiences-container">

          <div className="experience-heading">

            <div>

              <span className="experience-section-label">
                CURATED EXPERIENCES
              </span>

              <h2>
                Choose Your
                <br />
                <em>Kind of Escape.</em>
              </h2>

            </div>

            <div className="experience-heading-right">

              <span>08 EXPERIENCES</span>

              <p>
                Adventure, culture, relaxation or food —
                discover experiences designed around how
                you love to travel.
              </p>

            </div>

          </div>


          <div className="experience-grid">

            {experiences.map((experience, index) => (

              <article
                className={`experience-card experience-card-${index + 1}`}
                key={experience.number}
              >

                <div className="experience-image">

                  <img
                    src={experience.image}
                    alt={experience.title}
                    loading="lazy"
                  />

                  <div className="experience-image-overlay"></div>

                  <span className="experience-number">
                    {experience.number}
                  </span>

                  <span className="experience-category">
                    {experience.category}
                  </span>

                  <span className="experience-image-arrow">
                    ↗
                  </span>

                </div>

                <div className="experience-content">

                  <span className="experience-location">
                    {experience.location}
                  </span>

                  <h3>
                    {experience.title}
                  </h3>

                  <p>
                    {experience.description}
                  </p>

                  <Link to="/contact">
                    Discover Experience
                    <span>↗</span>
                  </Link>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* PHILOSOPHY */}
      <section className="experience-philosophy">

        <div className="experience-philosophy-bg"></div>

        <div className="experience-philosophy-overlay"></div>

        <div className="experience-philosophy-content">

          <span>
            OUR TRAVEL PHILOSOPHY
          </span>

          <h2>
            Don't Collect
            <br />
            <em>Places.</em>
            <br />
            Collect Moments.
          </h2>

          <p>
            Because years later, you may not remember
            every street you walked through — but you'll
            remember how that place made you feel.
          </p>

        </div>

      </section>


      {/* HIGHLIGHTS */}
      <section className="experience-highlights">

        <div className="experiences-container">

          <div className="experience-highlight-heading">

            <span className="experience-section-label">
              THE EASTWEST WAY
            </span>

            <h2>
              Four Ways
              <br />
              <em>To Feel India.</em>
            </h2>

          </div>

          <div className="experience-highlight-grid">

            {highlights.map((item) => (

              <div
                className="experience-highlight-card"
                key={item.number}
              >

                <div className="highlight-top">

                  <span>
                    {item.number}
                  </span>

                  <strong>
                    {item.icon}
                  </strong>

                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

                <div className="highlight-arrow">
                  ↗
                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* FEATURE */}
      <section className="experience-feature">

        <div className="experience-feature-bg"></div>
        <div className="experience-feature-overlay"></div>

        <div className="experience-feature-content">

          <span>
            ONE JOURNEY
          </span>

          <h2>
            A Thousand
            <br />
            <em>Memories.</em>
          </h2>

          <p>
            Imagine waking up in a Himalayan village,
            watching the sunset over a desert fort and
            ending your day around a local dinner table.
          </p>

          <Link to="/packages">
            Find Your Journey
            <span>↗</span>
          </Link>

        </div>

      </section>


      {/* CUSTOM EXPERIENCE */}
      <section className="experience-custom">

        <div className="experiences-container">

          <div className="experience-custom-box">

            <div className="custom-watermark">
              EW
            </div>

            <div className="experience-custom-content">

              <span className="experience-section-label">
                MAKE IT PERSONAL
              </span>

              <h2>
                Your Dream.
                <br />
                <em>Your Experience.</em>
              </h2>

              <p>
                Want something completely different?
                Tell us what you love and we'll design
                an experience around you.
              </p>

              <Link to="/contact">
                Create My Experience
                <span>↗</span>
              </Link>

            </div>

            <div className="custom-circle">
              <span>
                EAST
                <br />
                ×
                <br />
                WEST
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="experience-final">

        <div className="experience-final-content">

          <span>
            YOUR NEXT STORY
          </span>

          <h2>
            Go Somewhere.
            <br />
            <em>Feel Something.</em>
          </h2>

          <Link to="/packages">
            Start Exploring
            <span>→</span>
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Experiences;