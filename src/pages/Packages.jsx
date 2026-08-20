import { useState } from "react";
import { Link } from "react-router-dom";
import PackageCard from "../components/PackageCard";
import "./Packages.css";

const Packages = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const packages = [
    {
      image:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=90",
      region: "EAST",
      location: "Sikkim",
      duration: "6 Days / 5 Nights",
      title: "Sikkim Mountain Soul",
      description:
        "Wake up among Himalayan peaks, explore peaceful monasteries and discover the quiet beauty of Sikkim.",
      price: "₹32,999",
      oldPrice: "₹39,999",
      rating: "4.9",
      reviews: "128",
      tag: "BEST SELLER",
      highlight: "Mountain Escape",
    },

    {
      image:
        "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1400&q=90",
      region: "EAST",
      location: "Darjeeling",
      duration: "5 Days / 4 Nights",
      title: "Darjeeling Tea Escape",
      description:
        "Experience lush tea gardens, Himalayan sunrises, charming streets and unforgettable mountain views.",
      price: "₹24,999",
      oldPrice: "₹29,999",
      rating: "4.8",
      reviews: "96",
      tag: "POPULAR",
      highlight: "Tea & Mountains",
    },

    {
      image:
        "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=1400&q=90",
      region: "EAST",
      location: "Meghalaya",
      duration: "7 Days / 6 Nights",
      title: "Meghalaya Mist Trail",
      description:
        "Chase waterfalls, walk across living root bridges and explore the magical green landscapes of Meghalaya.",
      price: "₹36,999",
      oldPrice: "₹42,999",
      rating: "4.9",
      reviews: "114",
      tag: "TRENDING",
      highlight: "Nature & Adventure",
    },

    {
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=90",
      region: "WEST",
      location: "Rajasthan",
      duration: "7 Days / 6 Nights",
      title: "Royal Rajasthan",
      description:
        "Travel through magnificent forts, grand palaces, colourful bazaars and unforgettable royal landscapes.",
      price: "₹38,999",
      oldPrice: "₹45,999",
      rating: "4.9",
      reviews: "156",
      tag: "BEST SELLER",
      highlight: "Royal Heritage",
    },

    {
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90",
      region: "WEST",
      location: "Goa",
      duration: "5 Days / 4 Nights",
      title: "Goa Beyond Beaches",
      description:
        "Discover hidden beaches, Portuguese heritage, local cafés and beautiful coastal sunsets.",
      price: "₹24,999",
      oldPrice: "₹29,999",
      rating: "4.8",
      reviews: "142",
      tag: "POPULAR",
      highlight: "Coastal Escape",
    },

    {
      image:
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=90",
      region: "WEST",
      location: "Udaipur • Jodhpur",
      duration: "6 Days / 5 Nights",
      title: "Lakes & Blue Streets",
      description:
        "Experience shimmering lakes, majestic palaces, blue streets and the timeless charm of Rajasthan.",
      price: "₹34,999",
      oldPrice: "₹41,999",
      rating: "4.9",
      reviews: "103",
      tag: "ROMANTIC",
      highlight: "Royal Romance",
    },

    {
      image:
        "https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&w=1400&q=90",
      region: "WEST",
      location: "Gujarat",
      duration: "5 Days / 4 Nights",
      title: "Gujarat Culture Trail",
      description:
        "Explore ancient temples, vibrant crafts, white desert landscapes and authentic Gujarati culture.",
      price: "₹27,999",
      oldPrice: "₹33,999",
      rating: "4.8",
      reviews: "87",
      tag: "CULTURE",
      highlight: "Art & Heritage",
    },

    {
      image:
        "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1400&q=90",
      region: "EAST",
      location: "Assam",
      duration: "6 Days / 5 Nights",
      title: "Assam Wilderness",
      description:
        "Discover tea plantations, wildlife, river landscapes and peaceful escapes surrounded by nature.",
      price: "₹29,999",
      oldPrice: "₹35,999",
      rating: "4.7",
      reviews: "74",
      tag: "WILDLIFE",
      highlight: "Nature & Wildlife",
    },

    {
      image:
        "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1400&q=90",
      region: "WEST",
      location: "Jaisalmer",
      duration: "5 Days / 4 Nights",
      title: "Thar Desert Nights",
      description:
        "Ride across golden dunes, enjoy folk music and spend an unforgettable night beneath desert skies.",
      price: "₹28,999",
      oldPrice: "₹34,999",
      rating: "4.8",
      reviews: "91",
      tag: "ADVENTURE",
      highlight: "Desert Safari",
    },

    {
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=90",
      region: "EAST",
      location: "Odisha",
      duration: "5 Days / 4 Nights",
      title: "Odisha Heritage Escape",
      description:
        "Explore ancient temples, coastal beauty, traditional art and the cultural heart of Odisha.",
      price: "₹25,999",
      oldPrice: "₹30,999",
      rating: "4.7",
      reviews: "68",
      tag: "HERITAGE",
      highlight: "Culture & Coast",
    },

    {
      image:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=90",
      region: "WEST",
      location: "Maharashtra",
      duration: "6 Days / 5 Nights",
      title: "Maharashtra Explorer",
      description:
        "From energetic cities to historic forts and peaceful Konkan landscapes, experience Maharashtra differently.",
      price: "₹26,999",
      oldPrice: "₹32,999",
      rating: "4.8",
      reviews: "82",
      tag: "EXPLORER",
      highlight: "City & Coast",
    },
  ];

  const filteredPackages =
    activeCategory === "ALL"
      ? packages
      : packages.filter(
          (item) => item.region === activeCategory
        );

  return (
    <main className="packages-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="packages-hero">

        <div className="packages-hero-image"></div>

        <div className="packages-hero-overlay"></div>

        <div className="packages-hero-content">

          <div className="packages-hero-top">

            <span className="packages-eyebrow">
              EAST × WEST COLLECTION
            </span>

            <span className="packages-hero-mark">
              EW
            </span>

          </div>

          <h1>
            Journeys
            <br />
            <span>Worth Taking.</span>
          </h1>

          <p>
            Curated escapes across India's most beautiful
            landscapes — from misty eastern mountains to
            golden western deserts.
          </p>

          <div className="packages-hero-actions">

            <a href="#packages">
              Explore Journeys
              <span>↓</span>
            </a>

            <span className="hero-small-text">
              12 CURATED ESCAPES
            </span>

          </div>

        </div>

      </section>


      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="packages-intro">

        <div className="packages-container">

          <div className="packages-intro-grid">

            <div className="packages-intro-title">

              <span className="packages-label">
                EASTWEST ESCAPE
              </span>

              <h2>
                Don't Just
                <br />
                <span>Go Somewhere.</span>
              </h2>

            </div>

            <div className="packages-intro-text">

              <p>
                Choose a journey that matches your mood.
                Mountains for the adventurous. Palaces for
                the curious. Beaches for the dreamers.
              </p>

              <p>
                Every EastWest Escape is carefully designed
                to bring you closer to the places, people,
                flavours and stories that make India special.
              </p>

              <div className="intro-signature">
                <span>EW</span>
                <p>
                  Travel differently.
                  <br />
                  Feel deeply.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          PACKAGES
      ===================================================== */}

      <section
        className="packages-list"
        id="packages"
      >

        <div className="packages-container">

          <div className="packages-heading">

            <div>

              <span className="packages-label">
                THE COLLECTION
              </span>

              <h2>
                Find Your
                <br />
                <span>Kind of Escape.</span>
              </h2>

            </div>

            <div className="packages-total">

              <strong>
                {String(filteredPackages.length).padStart(2, "0")}
              </strong>

              <span>
                JOURNEYS
              </span>

            </div>

          </div>


          {/* FILTER */}

          <div className="package-filter-wrapper">

            <div className="package-filters">

              {["ALL", "EAST", "WEST"].map(
                (category) => (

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
                    {category === "ALL"
                      ? "All Journeys"
                      : category === "EAST"
                      ? "East India"
                      : "West India"}
                  </button>

                )
              )}

            </div>

            <span className="filter-note">
              {activeCategory === "ALL"
                ? "Exploring both directions"
                : `Exploring ${activeCategory} India`}
            </span>

          </div>


          {/* PACKAGE GRID */}

          <div className="packages-grid">

            {filteredPackages.map(
              (pkg, index) => (

                <article
                  className="package-item"
                  key={`${pkg.title}-${index}`}
                >

                  <div className="package-item-top">

                    <span className="package-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`package-region package-${pkg.region.toLowerCase()}`}
                    >
                      {pkg.region}
                    </span>

                  </div>


                  <div className="package-image-wrapper">

                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85";
                      }}
                    />

                    <div className="package-image-shade"></div>

                    <span className="package-tag">
                      {pkg.tag}
                    </span>

                    <span className="package-highlight">
                      {pkg.highlight}
                    </span>

                  </div>


                  <div className="package-info">

                    <div className="package-location-row">

                      <span>
                        ✦ {pkg.location}
                      </span>

                      <span>
                        {pkg.duration}
                      </span>

                    </div>

                    <h3>
                      {pkg.title}
                    </h3>

                    <p>
                      {pkg.description}
                    </p>


                    <div className="package-rating">

                      <span className="stars">
                        ★★★★★
                      </span>

                      <strong>
                        {pkg.rating}
                      </strong>

                      <span>
                        ({pkg.reviews} travellers)
                      </span>

                    </div>


                    <div className="package-bottom">

                      <div className="package-price">

                        <span>
                          FROM
                        </span>

                        <strong>
                          {pkg.price}
                        </strong>

                        <del>
                          {pkg.oldPrice}
                        </del>

                      </div>

                      <Link to="/contact">
                        View Journey
                        <span>↗</span>
                      </Link>

                    </div>

                  </div>

                </article>

              )
            )}

          </div>


          {/* NO RESULTS */}

          {filteredPackages.length === 0 && (

            <div className="packages-empty">

              <span>
                ✦
              </span>

              <h3>
                No journeys found
              </h3>

              <p>
                Try exploring another direction.
              </p>

            </div>

          )}

        </div>

      </section>


      {/* =====================================================
          EAST × WEST SPLIT
      ===================================================== */}

      <section className="package-directions">

        <div className="package-direction east-direction">

          <div className="direction-image"></div>

          <div className="direction-overlay"></div>

          <div className="direction-content">

            <span>
              01 / EAST
            </span>

            <h2>
              Mist.
              <br />
              Mountains.
              <br />
              <strong>Magic.</strong>
            </h2>

            <p>
              Discover Himalayan landscapes, tea gardens,
              waterfalls, wildlife and cultures that feel
              worlds away.
            </p>

            <Link to="/east-india">
              Explore East India →
            </Link>

          </div>

        </div>


        <div className="package-direction west-direction">

          <div className="direction-image"></div>

          <div className="direction-overlay"></div>

          <div className="direction-content">

            <span>
              02 / WEST
            </span>

            <h2>
              Royal.
              <br />
              Golden.
              <br />
              <strong>Free.</strong>
            </h2>

            <p>
              From royal palaces and golden deserts to
              beaches, heritage towns and colourful streets.
            </p>

            <Link to="/west-india">
              Explore West India →
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          CUSTOM PACKAGE
      ===================================================== */}

      <section className="custom-package">

        <div className="custom-package-bg"></div>

        <div className="custom-package-overlay"></div>

        <div className="custom-package-content">

          <span className="packages-label">
            NOTHING FITS?
          </span>

          <h2>
            Your Dream.
            <br />
            <strong>Your Route.</strong>
          </h2>

          <p>
            Tell us where you want to go, what you want to
            experience and how you want to travel.
            We'll build the journey around you.
          </p>

          <Link to="/plan-trip">
            Design My Journey
            <span>→</span>
          </Link>

        </div>

      </section>


      {/* =====================================================
          WHY BOOK
      ===================================================== */}

      <section className="why-book">

        <div className="packages-container">

          <div className="why-book-heading">

            <span className="packages-label">
              THE EASTWEST PROMISE
            </span>

            <h2>
              More Than
              <br />
              <span>A Package.</span>
            </h2>

            <p>
              We believe a great journey is about more than
              ticking destinations off a list.
            </p>

          </div>


          <div className="why-book-grid">

            <div className="why-book-card">

              <span className="why-number">
                01
              </span>

              <div className="why-book-icon">
                ✦
              </div>

              <h3>
                Thoughtfully Curated
              </h3>

              <p>
                Every itinerary focuses on experiences,
                not just sightseeing.
              </p>

            </div>


            <div className="why-book-card">

              <span className="why-number">
                02
              </span>

              <div className="why-book-icon">
                ◇
              </div>

              <h3>
                Completely Flexible
              </h3>

              <p>
                Change your dates, stays, activities and
                destinations around your needs.
              </p>

            </div>


            <div className="why-book-card">

              <span className="why-number">
                03
              </span>

              <div className="why-book-icon">
                ◎
              </div>

              <h3>
                Local At Heart
              </h3>

              <p>
                Go beyond tourist spots and discover places
                with authentic local character.
              </p>

            </div>


            <div className="why-book-card">

              <span className="why-number">
                04
              </span>

              <div className="why-book-icon">
                ♡
              </div>

              <h3>
                Always With You
              </h3>

              <p>
                Our support continues before, during and
                after your journey.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="packages-cta">

        <div className="packages-cta-bg"></div>

        <div className="packages-cta-overlay"></div>

        <div className="packages-cta-content">

          <span className="packages-label">
            THE ROAD IS WAITING
          </span>

          <h2>
            Where Will
            <br />
            <span>You Go Next?</span>
          </h2>

          <p>
            Your next unforgettable story could begin
            somewhere between East and West.
          </p>

          <div className="cta-actions">

            <Link to="/plan-trip">
              Plan My Escape →
            </Link>

            <Link
              className="cta-secondary"
              to="/destinations"
            >
              Explore Destinations
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Packages;