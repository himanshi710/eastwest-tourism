import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  const values = [
    {
      number: "01",
      title: "Feel The Place",
      text: "We believe a destination should be felt, not simply photographed.",
    },
    {
      number: "02",
      title: "Follow Curiosity",
      text: "The most memorable journeys often begin with a road you didn't plan to take.",
    },
    {
      number: "03",
      title: "Meet India",
      text: "Food, people, traditions and everyday moments are at the heart of every escape.",
    },
    {
      number: "04",
      title: "Leave Lightly",
      text: "We believe beautiful places deserve thoughtful travellers.",
    },
  ];

  const journey = [
    {
      number: "01",
      title: "Imagine",
      subtitle: "It starts somewhere in your mind.",
      text: "A misty morning in the hills. A slow afternoon beside the sea. A sunset somewhere you've never been.",
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
    },
    {
      number: "02",
      title: "Wander",
      subtitle: "Then we find the way.",
      text: "We uncover places, stays and experiences that feel right for the kind of traveller you are.",
      image:
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=85",
    },
    {
      number: "03",
      title: "Become",
      subtitle: "Somewhere along the way, something changes.",
      text: "You stop being a visitor and start becoming part of the landscape, even if only for a little while.",
      image:
        "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=85",
    },
  ];

  return (
    <main className="unique-about">

      {/* ================= HERO ================= */}

      <section className="ua-hero">

        <div className="ua-hero-top">
          <span>ABOUT EASTWEST ESCAPE</span>
          <span>EST. 2026</span>
        </div>

        <div className="ua-hero-title">

          <div className="ua-title-line">
            <span>NOT</span>
            <em>JUST</em>
          </div>

          <div className="ua-title-line ua-title-offset">
            <strong>TRAVEL.</strong>
          </div>

          <div className="ua-title-line">
            <span>AN</span>
            <em>ESCAPE.</em>
          </div>

        </div>

        <div className="ua-hero-bottom">

          <p>
            East meets West.
            <br />
            India meets you.
          </p>

          <div className="ua-scroll">
            SCROLL
            <span>↓</span>
          </div>

        </div>

        <div className="ua-hero-orb"></div>

      </section>


      {/* ================= INTRO ================= */}

      <section className="ua-intro">

        <div className="ua-intro-number">
          01
        </div>

        <div className="ua-container">

          <div className="ua-intro-grid">

            <div className="ua-intro-label">
              <span>THE IDEA</span>
              <i>✦</i>
            </div>

            <div>

              <h2>
                India isn't
                <br />
                a destination.
                <br />
                <span>It's a feeling.</span>
              </h2>

              <div className="ua-intro-copy">

                <p>
                  You can see India in a hundred ways.
                  We wanted to help you experience it
                  in one very personal way — yours.
                </p>

                <p>
                  EastWest Escape connects the quiet
                  corners, colourful cultures and
                  unforgettable experiences that make
                  travelling here feel different.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= EAST / WEST ================= */}

      <section className="ua-directions">

        <div className="ua-direction east">

          <div className="ua-direction-bg"></div>

          <div className="ua-direction-content">

            <small>01 / EAST</small>

            <h2>
              Into the
              <br />
              <span>unknown.</span>
            </h2>

            <p>
              Misty mountains, emerald forests,
              quiet monasteries and roads that
              seem to disappear into the clouds.
            </p>

            <Link to="/east-india">
              Explore East India <span>↗</span>
            </Link>

          </div>

          <div className="ua-direction-word">
            EAST
          </div>

        </div>


        <div className="ua-direction west">

          <div className="ua-direction-bg"></div>

          <div className="ua-direction-content">

            <small>02 / WEST</small>

            <h2>
              Into the
              <br />
              <span>golden hour.</span>
            </h2>

            <p>
              Royal cities, endless deserts,
              colourful streets and coastlines
              that stretch beyond the horizon.
            </p>

            <Link to="/west-india">
              Explore West India <span>↗</span>
            </Link>

          </div>

          <div className="ua-direction-word">
            WEST
          </div>

        </div>

      </section>


      {/* ================= MANIFESTO ================= */}

      <section className="ua-manifesto">

        <div className="ua-container">

          <div className="ua-manifesto-top">

            <span>OUR MANIFESTO</span>

            <span>02 — 06</span>

          </div>

          <h2>
            Go where
            <br />
            <i>the map</i>
            <br />
            gets interesting.
          </h2>

          <div className="ua-manifesto-bottom">

            <p>
              We don't believe in ticking places
              off a list.
            </p>

            <p>
              We believe in staying a little longer,
              looking a little closer and leaving
              with a story you couldn't have planned.
            </p>

          </div>

        </div>

      </section>


      {/* ================= VALUES ================= */}

      <section className="ua-values">

        <div className="ua-container">

          <div className="ua-section-head">

            <div>
              <span>WHAT WE BELIEVE</span>

              <h2>
                Four things.
                <br />
                <strong>One philosophy.</strong>
              </h2>
            </div>

            <p>
              The little rules behind every
              EastWest Escape.
            </p>

          </div>


          <div className="ua-values-grid">

            {values.map((value) => (

              <article
                className="ua-value"
                key={value.number}
              >

                <div className="ua-value-top">

                  <span>{value.number}</span>

                  <span>✦</span>

                </div>

                <h3>
                  {value.title}
                </h3>

                <p>
                  {value.text}
                </p>

                <div className="ua-value-line"></div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ================= JOURNEY ================= */}

      <section className="ua-journey">

        <div className="ua-container">

          <div className="ua-journey-header">

            <span>THE EASTWEST JOURNEY</span>

            <h2>
              How an escape
              <br />
              <i>comes alive.</i>
            </h2>

          </div>


          <div className="ua-journey-list">

            {journey.map((item, index) => (

              <article
                className={`ua-journey-card card-${index + 1}`}
                key={item.number}
              >

                <div className="ua-journey-image">

                  <img
                    src={item.image}
                    alt={item.title}
                  />

                  <span>
                    {item.number}
                  </span>

                </div>

                <div className="ua-journey-content">

                  <small>
                    {item.subtitle}
                  </small>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.text}
                  </p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ================= BIG IMAGE ================= */}

      <section className="ua-big-image">

        <div className="ua-big-image-bg"></div>

        <div className="ua-big-image-content">

          <span>THE MOMENT</span>

          <h2>
            Somewhere
            <br />
            between
            <br />
            <i>here & there.</i>
          </h2>

        </div>

        <div className="ua-big-image-caption">
          EASTWEST ESCAPE / INDIA
        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="ua-final">

        <div className="ua-final-circle">
          ✦
        </div>

        <span>
          YOUR NEXT CHAPTER
        </span>

        <h2>
          Where will
          <br />
          <i>you escape?</i>
        </h2>

        <p>
          East or West.
          <br />
          The story is yours.
        </p>

        <Link to="/plan-trip">
          Start Your Journey <span>→</span>
        </Link>

      </section>

    </main>
  );
};

export default About;