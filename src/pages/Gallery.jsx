import { useState } from "react";
import { Link } from "react-router-dom";
import "./Gallery.css";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = ["ALL", "EAST", "WEST", "NATURE", "CULTURE"];

  const gallery = [
    {
      image:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=85",
      category: "EAST",
      title: "Himalayan Morning",
      location: "Sikkim",
    },
    {
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=85",
      category: "WEST",
      title: "Royal Rajasthan",
      location: "Rajasthan",
    },
    {
      image:
        "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1400&q=85",
      category: "NATURE",
      title: "Into The Wild",
      location: "Meghalaya",
    },
    {
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=85",
      category: "WEST",
      title: "Coastal Escape",
      location: "Goa",
    },
    {
      image:
        "https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=1400&q=85",
      category: "WEST",
      title: "Golden Sands",
      location: "Jaisalmer",
    },
    {
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=85",
      category: "NATURE",
      title: "Into The Hills",
      location: "Darjeeling",
    },
  
    {
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1400&q=85",
      category: "CULTURE",
      title: "A Timeless Wonder",
      location: "India",
    },
    {
      image:
        "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=85",
      category: "EAST",
      title: "Green Horizons",
      location: "Assam",
    },
    {
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=85",
      category: "EAST",
      title: "Misty Trails",
      location: "Meghalaya",
    },
    {
      image:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=85",
      category: "CULTURE",
      title: "Heritage India",
      location: "Agra",
    },
  ];

  const filteredGallery =
    activeCategory === "ALL"
      ? gallery
      : gallery.filter(
          (item) =>
            item.category === activeCategory ||
            (activeCategory === "NATURE" &&
              item.category === "EAST")
        );

  return (
    <main className="gallery-page">

      {/* HERO */}
      <section className="gallery-hero">

        <div className="gallery-hero-overlay"></div>

        <div className="gallery-hero-content">

          <span className="gallery-label">
            VISUAL JOURNEY
          </span>

          <h1>
            See The
            <br />
            <span>Escape.</span>
          </h1>

          <p>
            A collection of places, people, colours and moments
            that make travelling through India unforgettable.
          </p>

        </div>

      </section>

      {/* INTRO */}
     <section className="gallery-intro">

  <div className="gallery-container">

    <div className="gallery-intro-grid">

      {/* LEFT */}
      <div className="gallery-intro-left">

        <span className="gallery-section-label">
          THE EASTWEST COLLECTION
        </span>

        <div className="gallery-title-wrap">

          <span className="gallery-title-number">
            01
          </span>

          <h2>
            Beyond
            <br />
            <span>the Lens.</span>
          </h2>

        </div>

        <div className="gallery-title-line">
          <span></span>
          <small>CURATED MOMENTS • INDIA</small>
        </div>

      </div>


      {/* RIGHT */}
      <div className="gallery-intro-text">

        <span className="gallery-intro-mark">
          ✦
        </span>

        <p>
          We don't simply collect photographs.
          We collect the feeling behind them.
        </p>

        <p className="gallery-intro-subtext">
          From quiet mountain mornings to colourful
          streets, golden deserts and peaceful beaches,
          every frame captures a small part of the
          EastWest Escape journey.
        </p>

        <div className="gallery-intro-meta">

          <span>EXPLORE</span>

          <div className="gallery-meta-line"></div>

          <span>THE COLLECTION ↓</span>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* FILTER */}
      <section className="gallery-section">

        <div className="gallery-container">

          <div className="gallery-top">

            <div className="gallery-filter">

              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setActiveCategory(category)
                  }
                >
                  {category}
                </button>
              ))}

            </div>

            <span className="gallery-count">
              {filteredGallery.length} STORIES
            </span>

          </div>

          {/* GALLERY GRID */}
          <div className="gallery-grid">

            {filteredGallery.map((item, index) => (
              <article
                className={`gallery-item gallery-item-${index + 1}`}
                key={`${item.title}-${index}`}
              >

                <div className="gallery-image">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <div className="gallery-image-overlay"></div>

                  <div className="gallery-item-info">

                    <span>
                      {item.category}
                    </span>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.location}
                    </p>

                  </div>

                  <div className="gallery-view">
                    +
                  </div>

                </div>

              </article>
            ))}

          </div>

          {filteredGallery.length === 0 && (
            <div className="gallery-empty">
              <h3>No stories found.</h3>
              <p>
                Try selecting another category.
              </p>
            </div>
          )}

        </div>

      </section>

      {/* QUOTE */}
      <section className="gallery-quote">

        <div className="gallery-quote-content">

          <span>
            THE ART OF TRAVEL
          </span>

          <h2>
            “A journey is best measured
            <br />
            in <strong>memories.</strong>”
          </h2>

          <p>
            Keep exploring. Keep discovering.
          </p>

        </div>

      </section>

      {/* CTA */}
      <section className="gallery-cta">

        <div className="gallery-cta-content">

          <span className="gallery-section-label">
            YOUR TURN
          </span>

          <h2>
            Create Your
            <br />
            <span>Own Story.</span>
          </h2>

          <p>
            The next beautiful frame could be yours.
          </p>

          <Link to="/packages">
            Explore Journeys →
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Gallery;