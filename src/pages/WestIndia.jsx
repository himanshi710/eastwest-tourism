import { Link } from "react-router-dom";
import DestinationCard from "../components/DestinationCard";
import PackageCard from "../components/PackageCard";
import "./WestIndia.css";

const WestIndia = () => {
  const destinations = [
    {
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      location: "Rajasthan",
      title: "Rajasthan",
      description:
        "Discover majestic forts, royal palaces, colorful streets and the golden Thar Desert.",
      link: "/destinations",
    },
    {
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      location: "Goa",
      title: "Goa",
      description:
        "Relax on tropical beaches, explore Portuguese heritage and enjoy the vibrant coastal lifestyle.",
      link: "/destinations",
    },
    {
      image:
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      location: "Udaipur",
      title: "Udaipur",
      description:
        "Experience romantic lakes, magnificent palaces and the timeless elegance of Mewar.",
      link: "/destinations",
    },
    {
      image:
        "https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      location: "Gujarat",
      title: "Gujarat",
      description:
        "Explore colorful handicrafts, ancient temples, white deserts and rich Gujarati culture.",
      link: "/destinations",
    },
    
    {
      image:
        "https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      location: "Jaisalmer",
      title: "Jaisalmer",
      description:
        "Ride across golden sand dunes and discover the enchanting beauty of the desert city.",
      link: "/destinations",
    },
  ];

  const experiences = [
    {
      icon: "🏰",
      title: "Royal Heritage",
      text: "Step inside magnificent palaces and forts that tell stories of India's royal past.",
    },
    {
      icon: "🏜️",
      title: "Desert Adventures",
      text: "Experience camel safaris, golden dunes and magical desert sunsets.",
    },
    {
      icon: "🌊",
      title: "Coastal Escapes",
      text: "Relax beside beautiful beaches and discover the charm of India's western coast.",
    },
    {
      icon: "🍛",
      title: "Flavours of the West",
      text: "Taste authentic Gujarati, Rajasthani, Goan and Maharashtrian cuisines.",
    },
  ];

  const packages = [
    {
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      duration: "7 Days / 6 Nights",
      title: "Royal Rajasthan",
      description:
        "Explore Jaipur, Jodhpur, Jaisalmer and Udaipur through a beautiful royal journey.",
      price: "₹38,999",
      oldPrice: "₹45,999",
      rating: "4.9",
    },
    {
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      duration: "5 Days / 4 Nights",
      title: "Goa Coastal Escape",
      description:
        "Enjoy sunny beaches, Portuguese architecture, local cuisine and relaxing evenings.",
      price: "₹24,999",
      oldPrice: "₹29,999",
      rating: "4.8",
    },
    {
      image:
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      duration: "6 Days / 5 Nights",
      title: "Udaipur & Jodhpur",
      description:
        "A royal escape through blue cities, beautiful lakes and magnificent Rajasthan palaces.",
      price: "₹34,999",
      oldPrice: "₹41,999",
      rating: "4.9",
    },
  ];

  return (
    <main className="west-page">

      {/* HERO */}
      <section className="west-hero">

        <div className="west-hero-overlay"></div>

        <div className="west-hero-content">

          <span className="west-label">
            WEST INDIA
          </span>

          <h1>
            Where Royalty
            <br />
            <span>Meets Adventure.</span>
          </h1>

          <p>
            Wander through magnificent palaces, golden deserts,
            vibrant cities and endless coastal landscapes.
          </p>

          <div className="west-hero-buttons">

            <a
              href="#west-destinations"
              className="west-primary-btn"
            >
              Explore West India →
            </a>

            <Link
              to="/plan-trip"
              className="west-secondary-btn"
            >
              Plan My Journey
            </Link>

          </div>

        </div>

        <div className="west-hero-bottom">
          <span>ROYALTY</span>
          <span>•</span>
          <span>DESERT</span>
          <span>•</span>
          <span>BEACHES</span>
          <span>•</span>
          <span>HERITAGE</span>
        </div>

      </section>

      {/* INTRO */}
      <section className="west-intro">

        <div className="west-container west-intro-grid">

          <div>
            <span className="west-section-label">
              THE WESTERN CHARM
            </span>

            <h2>
              A Journey
              <br />
              <span>Like No Other.</span>
            </h2>
          </div>

          <div className="west-intro-text">

            <p>
              West India is where India's royal history,
              colorful culture and natural beauty come together.
            </p>

            <p>
              From the golden sands of Rajasthan to the peaceful
              beaches of Goa, every corner offers a completely
              different experience.
            </p>

          </div>

        </div>

      </section>

      {/* DESTINATIONS */}
      <section
        className="west-destinations"
        id="west-destinations"
      >

        <div className="west-container">

          <div className="west-section-heading">

            <span className="west-section-label">
              PLACES TO EXPLORE
            </span>

            <h2>
              Discover the
              <br />
              <span>Western Wonders.</span>
            </h2>

            <p>
              Explore royal cities, desert landscapes,
              beautiful beaches and cultural treasures.
            </p>

          </div>

          <div className="west-destination-grid">

            {destinations.map((destination, index) => (
              <DestinationCard
                key={index}
                {...destination}
              />
            ))}

          </div>

        </div>

      </section>

      {/* EXPERIENCES */}
      <section className="west-experiences">

        <div className="west-container">

          <div className="west-section-heading west-center-heading">

            <span className="west-section-label">
              EXPERIENCE THE WEST
            </span>

            <h2>
              Stories Written
              <br />
              <span>In Every Corner.</span>
            </h2>

          </div>

          <div className="west-experience-grid">

            {experiences.map((experience, index) => (
              <div
                className="west-experience-card"
                key={index}
              >

                <div className="west-experience-number">
                  0{index + 1}
                </div>

                <div className="west-experience-icon">
                  {experience.icon}
                </div>

                <h3>
                  {experience.title}
                </h3>

                <p>
                  {experience.text}
                </p>

                <span className="west-experience-arrow">
                  →
                </span>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ROYAL EXPERIENCE BANNER */}
      <section className="west-banner">

        <div className="west-banner-overlay"></div>

        <div className="west-banner-content">

          <span>
            LIVE LIKE ROYALTY
          </span>

          <h2>
            Your Palace.
            <br />
            Your Story.
          </h2>

          <p>
            Stay in heritage properties, walk through royal
            courtyards and experience Rajasthan like never before.
          </p>

          <Link to="/experiences">
            Discover Royal Experiences →
          </Link>

        </div>

      </section>

      {/* PACKAGES */}
      <section className="west-packages">

        <div className="west-container">

          <div className="west-section-heading">

            <span className="west-section-label">
              CURATED JOURNEYS
            </span>

            <h2>
              The West,
              <br />
              <span>Your Way.</span>
            </h2>

          </div>

          <div className="west-package-grid">

            {packages.map((pkg, index) => (
              <PackageCard
                key={index}
                {...pkg}
              />
            ))}

          </div>

          <div className="west-packages-btn">

            <Link to="/packages">
              View All West India Packages →
            </Link>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="west-cta">

        <div className="west-cta-overlay"></div>

        <div className="west-cta-content">

          <span className="west-section-label">
            YOUR WEST INDIA STORY
          </span>

          <h2>
            Ready to
            <br />
            <span>Go West?</span>
          </h2>

          <p>
            Let us create your perfect western escape,
            filled with royal moments, adventure and discovery.
          </p>

          <Link to="/plan-trip">
            Plan My West India Trip →
          </Link>

        </div>

      </section>

    </main>
  );
};

export default WestIndia;