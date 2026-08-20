import { useState } from "react";
import { Link } from "react-router-dom";
import "./Journal.css";

const Journal = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = [
    "ALL",
    "TRAVEL GUIDE",
    "INSPIRATION",
    "FOOD & CULTURE",
    "TIPS",
    "EAST INDIA",
    "WEST INDIA",
  ];

  const blogs = [
    {
      image:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=90",
      category: "EAST INDIA",
      title: "7 Beautiful Reasons to Explore the East of India",
      description:
        "From mist-covered mountains to timeless monasteries, discover an India that feels beautifully untouched.",
      date: "August 18, 2026",
      location: "East India",
      read: "7 MIN READ",
      author: "EastWest Editorial",
      featured: true,
    },

    {
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=90",
      category: "INSPIRATION",
      title: "A Royal Weekend in Rajasthan",
      description:
        "Palaces, golden streets and desert sunsets — experience Rajasthan through a slower, richer lens.",
      date: "August 12, 2026",
      location: "Rajasthan",
      read: "5 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=90",
      category: "TRAVEL GUIDE",
      title: "The Ultimate Guide to a Goa Escape",
      description:
        "Beyond the beaches, discover hidden cafés, quiet shores and unforgettable coastal experiences.",
      date: "August 08, 2026",
      location: "Goa",
      read: "6 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1400&q=90",
      category: "INSPIRATION",
      title: "Into the Green: Discovering Meghalaya",
      description:
        "Clouds, waterfalls and emerald valleys come together in one of India's most magical landscapes.",
      date: "August 02, 2026",
      location: "Meghalaya",
      read: "8 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=1400&q=90",
      category: "TRAVEL GUIDE",
      title: "Things to Know Before Visiting the Thar Desert",
      description:
        "A practical guide to exploring golden dunes, desert villages and unforgettable sunsets.",
      date: "July 28, 2026",
      location: "Jaisalmer",
      read: "5 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=90",
      category: "FOOD & CULTURE",
      title: "Stories Hidden Inside India's Heritage",
      description:
        "Walk through ancient streets and discover the stories hidden behind India's magnificent heritage.",
      date: "July 15, 2026",
      location: "India",
      read: "6 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=90",
      category: "TIPS",
      title: "How to Plan Your Perfect India Escape",
      description:
        "A simple way to build a meaningful journey without turning your trip into a stressful checklist.",
      date: "July 09, 2026",
      location: "India",
      read: "4 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1400&q=90",
      category: "TIPS",
      title: "10 Smart Travel Tips for Your Next Journey",
      description:
        "Small travel decisions that can make your next adventure smoother, easier and more memorable.",
      date: "July 03, 2026",
      location: "Travel",
      read: "5 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1598091383021-15ddea10925d?auto=format&fit=crop&w=1400&q=90",
      category: "EAST INDIA",
      title: "A Slow Escape Through Sikkim",
      description:
        "Snow peaks, mountain roads and peaceful villages — discover Sikkim one beautiful moment at a time.",
      date: "June 28, 2026",
      location: "Sikkim",
      read: "7 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=90",
      category: "WEST INDIA",
      title: "Golden Hours in the Heart of Jaisalmer",
      description:
        "Where sandstone glows under the desert sun and every evening feels like a scene from another world.",
      date: "June 21, 2026",
      location: "Jaisalmer",
      read: "5 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1400&q=90",
      category: "EAST INDIA",
      title: "The Quiet Beauty of Darjeeling",
      description:
        "Wake up above the clouds and experience the timeless charm of India's legendary hill town.",
      date: "June 15, 2026",
      location: "Darjeeling",
      read: "6 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=1400&q=90",
      category: "WEST INDIA",
      title: "Beyond the Beaches: Discovering Konkan",
      description:
        "Explore sleepy coastal villages, local flavours and hidden landscapes along India's western coast.",
      date: "June 09, 2026",
      location: "Konkan",
      read: "6 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1400&q=90",
      category: "FOOD & CULTURE",
      title: "Flavours That Tell the Story of India",
      description:
        "A delicious journey through regional kitchens, traditional recipes and stories passed between generations.",
      date: "June 03, 2026",
      location: "India",
      read: "5 MIN READ",
      author: "EastWest Editorial",
    },

    {
      image:
        "https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&w=1400&q=90",
      category: "INSPIRATION",
      title: "Places That Make You Want to Stay Longer",
      description:
        "Some destinations are not meant to be rushed. Here are the places that make time slow down.",
      date: "May 28, 2026",
      location: "India",
      read: "6 MIN READ",
      author: "EastWest Editorial",
    },
  ];

  const featuredBlog = blogs.find((blog) => blog.featured);

  const filteredBlogs =
    activeCategory === "ALL"
      ? blogs.filter((blog) => !blog.featured)
      : blogs.filter(
          (blog) =>
            blog.category === activeCategory && !blog.featured
        );

  return (
    <main className="journal-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="journal-hero">

        <div className="journal-hero-image">
          <img
            src={featuredBlog.image}
            alt="Travel journal"
          />
        </div>

        <div className="journal-hero-gradient"></div>

        <div className="journal-hero-grid"></div>

        <div className="journal-hero-content">

          <div className="journal-kicker">
            <span></span>
            EASTWEST JOURNAL
            <span></span>
          </div>

          <h1>
            Stories
            <br />
            <em>Worth</em> Telling.
          </h1>

          <p>
            Places, people, flavours and journeys
            <br className="desktop-break" />
            that deserve to be remembered.
          </p>

          <div className="hero-scroll">
            <span>SCROLL TO EXPLORE</span>
            <div className="scroll-line"></div>
          </div>

        </div>

        <div className="hero-number">
          01
        </div>

      </section>


      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="journal-intro">

        <div className="journal-container">

          <div className="intro-small">
            <span>01</span>
            THE JOURNAL
          </div>

          <div className="journal-intro-grid">

            <div className="intro-title">
              <p>NOTES FROM</p>

              <h2>
                The
                <br />
                <span>Road.</span>
              </h2>
            </div>

            <div className="journal-intro-text">

              <div className="intro-big-number">
                2026
              </div>

              <p>
                Some journeys deserve more than a photograph.
                They deserve a story.
              </p>

              <p>
                Explore destination guides, local discoveries,
                cultural stories and ideas created for curious
                travellers who want to experience India differently.
              </p>

              <div className="intro-signature">
                <span>Travel deeper.</span>
                <span>Stay curious.</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURED STORY
      ===================================================== */}

      {featuredBlog && (
        <section className="journal-featured">

          <div className="journal-container">

            <div className="featured-heading">

              <div>
                <span>EDITOR'S PICK</span>
                <h2>Featured Story</h2>
              </div>

              <div className="featured-index">
                <span>01</span>
                <div></div>
                <span>14</span>
              </div>

            </div>


            <article className="featured-card">

              <div className="featured-image">

                <img
                  src={featuredBlog.image}
                  alt={featuredBlog.title}
                />

                <div className="featured-image-overlay"></div>

                <span className="featured-location">
                  {featuredBlog.location}
                </span>

                <div className="featured-image-number">
                  01
                </div>

              </div>


              <div className="featured-content">

                <div className="featured-meta-top">

                  <span>
                    {featuredBlog.category}
                  </span>

                  <span>
                    FEATURED STORY
                  </span>

                </div>

                <h2>
                  {featuredBlog.title}
                </h2>

                <p>
                  {featuredBlog.description}
                </p>

                <div className="featured-line"></div>

                <div className="featured-bottom">

                  <div className="featured-details">

                    <span>
                      {featuredBlog.date}
                    </span>

                    <span>
                      {featuredBlog.read}
                    </span>

                  </div>

                  <button className="story-button">
                    <span>Read Story</span>
                    <strong>↗</strong>
                  </button>

                </div>

              </div>

            </article>

          </div>

        </section>
      )}


      {/* =====================================================
          LATEST STORIES
      ===================================================== */}

      <section className="journal-section">

        <div className="journal-container">

          <div className="stories-header">

            <div>

              <div className="section-kicker">
                <span></span>
                LATEST STORIES
              </div>

              <h2>
                Find Your
                <br />
                <i>Next Inspiration.</i>
              </h2>

            </div>

            <div className="stories-count">
              <strong>
                {String(filteredBlogs.length).padStart(2, "0")}
              </strong>

              <span>
                STORIES
                <br />
                TO EXPLORE
              </span>
            </div>

          </div>


          {/* FILTERS */}

          <div className="journal-filter">

            <div className="filter-label">
              FILTER BY
            </div>

            <div className="filter-buttons">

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

          </div>


          {/* BLOG GRID */}

          <div className="journal-grid">

            {filteredBlogs.map((blog, index) => (

              <article
                className={`journal-card ${
                  index === 0
                    ? "large-card"
                    : index === 3
                    ? "wide-card"
                    : ""
                }`}
                key={`${blog.title}-${index}`}
              >

                <div className="journal-card-image">

                  <img
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                  />

                  <div className="card-overlay"></div>

                  <span className="card-category">
                    {blog.category}
                  </span>

                  <span className="card-number">
                    {String(index + 2).padStart(2, "0")}
                  </span>

                  <div className="card-arrow">
                    ↗
                  </div>

                </div>


                <div className="journal-card-content">

                  <div className="journal-card-meta">

                    <span>
                      {blog.date}
                    </span>

                    <span>
                      {blog.read}
                    </span>

                  </div>

                  <h3>
                    {blog.title}
                  </h3>

                  <p>
                    {blog.description}
                  </p>

                  <div className="card-footer">

                    <span>
                      {blog.location}
                    </span>

                    <button>
                      Read More
                      <strong>→</strong>
                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>


          {/* EMPTY */}

          {filteredBlogs.length === 0 && (

            <div className="journal-empty">

              <span>404</span>

              <h3>
                No stories found.
              </h3>

              <p>
                Try exploring another category.
              </p>

              <button
                onClick={() =>
                  setActiveCategory("ALL")
                }
              >
                View All Stories →
              </button>

            </div>

          )}

        </div>

      </section>


      {/* =====================================================
          QUOTE SECTION
      ===================================================== */}

      <section className="journal-quote">

        <div className="quote-image">

          <img
            src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2000&q=90"
            alt="Travel landscape"
          />

        </div>

        <div className="quote-overlay"></div>

        <div className="quote-content">

          <span>THE WAY WE TRAVEL</span>

          <h2>
            “The journey
            <br />
            <i>changes you.</i>”
          </h2>

          <p>
            — EastWest Journal
          </p>

        </div>

      </section>


      {/* =====================================================
          NEWSLETTER
      ===================================================== */}

      <section className="journal-newsletter">

        <div className="newsletter-decoration"></div>

        <div className="journal-container">

          <div className="newsletter-inner">

            <div className="newsletter-copy">

              <div className="section-kicker">
                <span></span>
                STAY CURIOUS
              </div>

              <h2>
                Stories in your
                <br />
                <i>inbox.</i>
              </h2>

              <p>
                Destination inspiration, hidden places,
                travel ideas and stories worth opening.
              </p>

            </div>


            <form
              className="journal-form"
              onSubmit={(e) => e.preventDefault()}
            >

              <label>
                YOUR EMAIL ADDRESS
              </label>

              <div className="form-row">

                <input
                  type="email"
                  placeholder="hello@example.com"
                  required
                />

                <button type="submit">
                  <span>Subscribe</span>
                  <strong>↗</strong>
                </button>

              </div>

              <small>
                No spam. Just beautiful journeys.
              </small>

            </form>

          </div>

        </div>

      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="journal-cta">

        <div className="cta-background">

          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=90"
            alt="Mountain journey"
          />

        </div>

        <div className="cta-overlay"></div>

        <div className="cta-content">

          <span className="cta-number">
            03
          </span>

          <div className="section-kicker light">
            <span></span>
            READY TO TRAVEL?
          </div>

          <h2>
            Turn The
            <br />
            <i>Story Into Reality.</i>
          </h2>

          <p>
            Your next chapter could begin somewhere
            beautifully unexpected.
          </p>

          <Link
            to="/packages"
            className="cta-button"
          >
            <span>Explore Packages</span>
            <strong>↗</strong>
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Journal;