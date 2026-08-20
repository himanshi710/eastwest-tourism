import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import DestinationCard from "../components/DestinationCard";
import PackageCard from "../components/PackageCard";
import "./Home.css";

const Home = () => {
  const destinations = [
    {
      image:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=85",
      region: "EAST INDIA",
      location: "Sikkim",
      title: "Sikkim",
      description:
        "Snow-covered mountains, peaceful monasteries and breathtaking Himalayan landscapes.",
      link: "/east-india",
    },
    {
      image:
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=85",
      region: "WEST INDIA",
      location: "Rajasthan",
      title: "Rajasthan",
      description:
        "Experience royal palaces, magnificent forts, golden deserts and colorful traditions.",
      link: "/west-india",
    },
    {
      image:
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=900&q=85",
      region: "EAST INDIA",
      location: "Odisha",
      title: "Odisha",
      description:
        "Discover ancient temples, beautiful beaches and a rich cultural heritage.",
      link: "/east-india",
    },
  ];

  const packages = [
    {
      image:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=85",
      region: "EAST INDIA",
      duration: "6 Days / 5 Nights",
      title: "Himalayan Escape",
      description:
        "A scenic journey through the mountains, monasteries and peaceful valleys of Sikkim.",
      price: "₹32,999",
      oldPrice: "₹39,999",
      rating: "4.9",
    },
    {
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      duration: "7 Days / 6 Nights",
      title: "Royal Rajasthan",
      description:
        "Explore grand forts, royal palaces, colorful markets and the golden Thar Desert.",
      price: "₹38,999",
      oldPrice: "₹45,999",
      rating: "4.8",
    },
    {
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
      region: "WEST INDIA",
      duration: "5 Days / 4 Nights",
      title: "Goa Coastal Escape",
      description:
        "Relax on beautiful beaches and experience the laid-back coastal charm of Goa.",
      price: "₹24,999",
      oldPrice: "₹29,999",
      rating: "4.9",
    },
  ];

  return (
    <main className="home-page">

      {/* HERO */}
      <Hero />

      {/* INTRO */}
      <section className="home-intro">
        <div className="home-container intro-grid">

          <div className="intro-heading">
            <span className="home-label">
              EAST MEETS WEST
            </span>

            <h2>
              One Country.
              <br />
              <span>Endless Stories.</span>
            </h2>
          </div>

          <div className="intro-description">
            <p>
              India is a world of contrasts. From the misty mountains
              and ancient temples of the East to the royal forts and
              sun-kissed beaches of the West.
            </p>

            <p>
              At EastWest Escape, we bring these incredible journeys
              together so you can experience India's most beautiful
              destinations in your own way.
            </p>

            <Link to="/about" className="text-link">
              Discover Our Story →
            </Link>
          </div>

        </div>
      </section>

      {/* EAST & WEST */}
      <section className="regions-section">

        <div className="home-container">

          <div className="section-heading">
            <span className="home-label">
              EXPLORE YOUR SIDE
            </span>

            <h2>
              East or West?
              <br />
              <span>Why Not Both?</span>
            </h2>

            <p>
              Two directions. Two different worlds. One unforgettable
              Indian adventure.
            </p>
          </div>

          <div className="region-showcase">

            {/* EAST */}
            <div className="region-showcase-card">

              <img
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=90"
                alt="East India"
              />

              <div className="region-shade"></div>

              <div className="region-showcase-content">

                <span>01 / EAST INDIA</span>

                <h3>
                  The
                  <br />
                  Mystical East
                </h3>

                <p>
                  Mountains, monasteries, waterfalls, tea gardens
                  and timeless traditions.
                </p>

                <Link to="/east-india">
                  Explore East India →
                </Link>

              </div>

            </div>

            {/* WEST */}
            <div className="region-showcase-card">

              <img
                src="https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=90"
                alt="West India"
              />

              <div className="region-shade"></div>

              <div className="region-showcase-content">

                <span>02 / WEST INDIA</span>

                <h3>
                  The
                  <br />
                  Royal West
                </h3>

                <p>
                  Royal palaces, golden deserts, vibrant cities
                  and endless coastlines.
                </p>

                <Link to="/west-india">
                  Explore West India →
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* DESTINATIONS */}
      <section className="destinations-section">

        <div className="home-container">

          <div className="section-heading destinations-heading">

            <div>
              <span className="home-label">
                HANDPICKED FOR YOU
              </span>

              <h2>
                Places Worth
                <br />
                <span>Discovering.</span>
              </h2>
            </div>

            <Link
              to="/destinations"
              className="outline-link"
            >
              View All Destinations →
            </Link>

          </div>

          <div className="destination-grid">

            {destinations.map((destination, index) => (
              <DestinationCard
                key={index}
                {...destination}
              />
            ))}

          </div>

        </div>

      </section>

      {/* PACKAGES */}
      <section className="packages-section">

        <div className="home-container">

          <div className="section-heading">

            <span className="home-label">
              CURATED JOURNEYS
            </span>

            <h2>
              Travel Made
              <br />
              <span>Extraordinary.</span>
            </h2>

            <p>
              Carefully designed experiences for travelers who want
              more than just a holiday.
            </p>

          </div>

          <div className="package-grid">

            {packages.map((pkg, index) => (
              <PackageCard
                key={index}
                {...pkg}
              />
            ))}

          </div>

          <div className="packages-button">

            <Link
              to="/packages"
              className="dark-outline-btn"
            >
              Explore All Packages →
            </Link>

          </div>

        </div>

      </section>

      {/* WHY US */}
      <section className="why-section">

        <div className="home-container why-grid">

          <div className="why-image">

            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85"
              alt="Travel experience"
            />

            <div className="experience-badge">
              <strong>10+</strong>
              <span>Years of<br />Experience</span>
            </div>

          </div>

          <div className="why-content">

            <span className="home-label">
              WHY EASTWEST ESCAPE
            </span>

            <h2>
              Travel Deeper.
              <br />
              <span>Feel More.</span>
            </h2>

            <p>
              We believe travel isn't about ticking places off a
              list. It's about the people you meet, the stories you
              collect and the moments you never forget.
            </p>

            <div className="why-points">

              <div>
                <span>01</span>

                <div>
                  <h3>Local Expertise</h3>
                  <p>
                    Our journeys are designed with authentic local
                    experiences.
                  </p>
                </div>
              </div>

              <div>
                <span>02</span>

                <div>
                  <h3>Personalized Trips</h3>
                  <p>
                    Every itinerary can be customized around you.
                  </p>
                </div>
              </div>

              <div>
                <span>03</span>

                <div>
                  <h3>Travel With Confidence</h3>
                  <p>
                    Dedicated support before and during your journey.
                  </p>
                </div>
              </div>

            </div>

            <Link
              to="/about"
              className="dark-btn"
            >
              More About Us →
            </Link>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="home-cta">

        <div className="home-cta-overlay"></div>

        <div className="home-cta-content">

          <span className="home-label">
            YOUR NEXT ADVENTURE
          </span>

          <h2>
            Where Will You
            <br />
            <span>Escape To?</span>
          </h2>

          <p>
            Tell us your dream destination and let us create
            a journey you'll always remember.
          </p>

          <Link
            to="/plan-trip"
            className="cta-button"
          >
            Start Planning My Trip →
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Home;