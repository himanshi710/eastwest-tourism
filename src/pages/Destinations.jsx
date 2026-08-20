import { useState } from "react";
import { Link } from "react-router-dom";
import DestinationCard from "../components/DestinationCard";
import "./Destinations.css";

const Destinations = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const destinations = [
    // =====================================================
    // EAST INDIA
    // =====================================================

    {
      image:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Sikkim",
      title: "Sikkim",
      description:
        "Snow-covered mountains, peaceful monasteries and breathtaking Himalayan landscapes.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "West Bengal",
      title: "Darjeeling",
      description:
        "Tea gardens, mountain views and charming colonial streets surrounded by nature.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Odisha",
      title: "Odisha",
      description:
        "Ancient temples, beautiful beaches and a rich cultural heritage.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Assam",
      title: "Assam",
      description:
        "Lush tea plantations, wildlife sanctuaries and the mighty Brahmaputra.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1622308644420-b20142dc993c?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Meghalaya",
      title: "Meghalaya",
      description:
        "Misty hills, waterfalls, caves and magical living root bridges.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Bihar",
      title: "Bodh Gaya",
      description:
        "A peaceful spiritual destination with deep Buddhist history and heritage.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Arunachal Pradesh",
      title: "Tawang",
      description:
        "A spectacular mountain escape filled with monasteries, valleys, lakes and Himalayan beauty.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Nagaland",
      title: "Nagaland",
      description:
        "Discover vibrant tribal traditions, dramatic hills, local festivals and untouched landscapes.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Tripura",
      title: "Tripura",
      description:
        "Explore royal palaces, ancient temples, forests and the peaceful charm of Northeast India.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Jharkhand",
      title: "Jharkhand",
      description:
        "Waterfalls, forests, tribal culture and scenic landscapes make Jharkhand an offbeat escape.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Kalimpong",
      title: "Kalimpong",
      description:
        "A peaceful hill town with Himalayan views, monasteries, orchards and colonial charm.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Gangtok",
      title: "Gangtok",
      description:
        "Experience mountain views, vibrant markets, monasteries and the peaceful spirit of Sikkim.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Kolkata",
      title: "Kolkata",
      description:
        "Discover grand colonial architecture, art, literature, street food and cultural heritage.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Puri",
      title: "Puri",
      description:
        "Relax on golden beaches and experience the spiritual atmosphere of Jagannath culture.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&w=1200&q=85",
      region: "EAST",
      location: "Kurseong",
      title: "Kurseong",
      description:
        "Escape into quiet tea estates, misty hills and peaceful mountain landscapes.",
    },

    // =====================================================
    // WEST INDIA
    // =====================================================

    {
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
      region: "WEST",
      location: "Rajasthan",
      title: "Rajasthan",
      description:
        "Royal palaces, magnificent forts, colorful cities and the golden Thar Desert.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
      region: "WEST",
      location: "Goa",
      title: "Goa",
      description:
        "Golden beaches, Portuguese heritage, tropical landscapes and vibrant nightlife.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85",
      region: "WEST",
      location: "Aurangabad",
      title: "Ajanta & Ellora",
      description:
        "Step into India's remarkable heritage through ancient caves, sculptures and architectural wonders.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85",
      region: "WEST",
      location: "Ahmedabad",
      title: "Ahmedabad",
      description:
        "Discover heritage architecture, local food, vibrant markets and the cultural heart of Gujarat.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
      region: "WEST",
      location: "Mount Abu",
      title: "Mount Abu",
      description:
        "A refreshing hill retreat with peaceful lakes, forested hills and beautiful viewpoints.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=85",
      region: "WEST",
      location: "Diu",
      title: "Diu",
      description:
        "Relax beside peaceful beaches, explore historic forts and enjoy the charm of this coastal escape.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
      region: "WEST",
      location: "Kutch",
      title: "Kutch",
      description:
        "Discover the surreal white salt desert, colorful handicrafts and vibrant local traditions.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85",
      region: "WEST",
      location: "Jodhpur",
      title: "Jodhpur",
      description:
        "Explore the Blue City, mighty Mehrangarh Fort, royal streets and desert culture.",
    },

    {
      image:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=85",
      region: "WEST",
      location: "Pune",
      title: "Pune",
      description:
        "Explore historic landmarks, vibrant cafés, cultural attractions and the gateway to the Western Ghats.",
    },
  ];

  const filteredDestinations =
    activeCategory === "ALL"
      ? destinations
      : destinations.filter(
        (item) => item.region === activeCategory
      );

  return (
    <main className="destinations-page">

      {/* ================= HERO ================= */}

      <section className="destinations-hero">

        {/* Background */}
        <div className="destinations-hero-bg"></div>

        {/* Overlay */}
        <div className="destinations-hero-overlay"></div>

        {/* Decorative Elements */}
        <div className="hero-orbit hero-orbit-one"></div>
        <div className="hero-orbit hero-orbit-two"></div>

        <div className="destinations-hero-content">

          <div className="destinations-hero-top">
            <span className="hero-line"></span>

            <span className="destinations-label">
              EAST <b>×</b> WEST
            </span>

            <span className="hero-line"></span>
          </div>

          <h1>
            Discover
            <br />
            <span>India.</span>
          </h1>

          <p>
            From the misty Himalayas of the East to the royal
            deserts and sun-kissed beaches of the West —
            discover places that feel made for you.
          </p>

          <a
            href="#destinations-list"
            className="hero-explore-btn"
          >
            <span>Explore Destinations</span>

            <b>↘</b>
          </a>

        </div>


        {/* Hero Side Number */}
        <div className="destinations-hero-number">
          <strong>01</strong>
          <span>DESTINATIONS</span>
        </div>


        {/* Bottom Scroll */}
        <div className="destination-scroll">

          <span>SCROLL TO EXPLORE</span>

          <div>
            <i></i>
          </div>

        </div>

      </section>

      {/* ================= INTRO ================= */}

      <section className="destinations-intro">

        <div className="destinations-container">

          <div className="destinations-intro-grid">

            <div>

              <span className="dest-section-label">
                FIND YOUR PLACE
              </span>

              <h2>
                Every Direction
                <br />
                <span>Has A Story.</span>
              </h2>

            </div>

            <div className="destinations-intro-text">

              <p>
                India is full of places that leave a lasting
                impression. Explore destinations that combine
                nature, culture, history and unforgettable
                experiences.
              </p>

              <p>
                Choose East or West and begin your next story
                with EastWest Escape.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= DESTINATION LIST ================= */}

      <section
        className="destinations-list"
        id="destinations-list"
      >

        <div className="destinations-container">

          <div className="destinations-heading">

            <div>

              <span className="dest-section-label">
                DESTINATIONS
              </span>

              <h2>
                Choose Your
                <br />
                <span>Next Escape.</span>
              </h2>

            </div>

            <div className="destination-count">

              <strong>
                {String(
                  filteredDestinations.length
                ).padStart(2, "0")}
              </strong>

              <span>
                DESTINATIONS
              </span>

            </div>

          </div>

          {/* ================= FILTER ================= */}

          <div className="destination-filters">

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

                  <span>
                    {category}
                  </span>

                  {activeCategory === category && (
                    <i>↗</i>
                  )}

                </button>

              )
            )}

          </div>

          {/* ================= CARDS ================= */}

          <div className="destinations-grid">

            {filteredDestinations.map(
              (destination, index) => (

                <div
                  className="destination-item"
                  key={`${destination.title}-${index}`}
                >

                  <div className="destination-number">
                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}
                  </div>

                  <DestinationCard
                    {...destination}
                  />

                </div>

              )
            )}

          </div>

        </div>

      </section>

      {/* ================= EAST / WEST SPLIT ================= */}

      <section className="destination-split">

        <div className="destination-split-card east-split">

          <div className="destination-split-overlay"></div>

          <div className="destination-split-content">

            <span>
              01 — EAST INDIA
            </span>

            <h2>
              Mountains,
              <br />
              <strong>Mist & Magic.</strong>
            </h2>

            <p>
              Himalayan escapes, tea gardens, waterfalls,
              monasteries and untouched landscapes.
            </p>

            <Link to="/east-india">
              Explore East India
              <span>↗</span>
            </Link>

          </div>

        </div>

        <div className="destination-split-card west-split">

          <div className="destination-split-overlay"></div>

          <div className="destination-split-content">

            <span>
              02 — WEST INDIA
            </span>

            <h2>
              Royalty,
              <br />
              <strong>Sand & Sea.</strong>
            </h2>

            <p>
              Royal palaces, golden deserts, vibrant cities
              and unforgettable coastal escapes.
            </p>

            <Link to="/west-india">
              Explore West India
              <span>↗</span>
            </Link>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="destinations-cta">

        <div className="destinations-cta-glow"></div>

        <div className="destinations-cta-content">

          <span className="dest-section-label">
            CAN'T DECIDE?
          </span>

          <h2>
            Tell Us Where
            <br />
            <span>You Want To Go.</span>
          </h2>

          <p>
            Share your travel dreams and we'll help you create
            the perfect East or West India journey.
          </p>

          <Link to="/contact">
            Start Planning
            <span>→</span>
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Destinations;