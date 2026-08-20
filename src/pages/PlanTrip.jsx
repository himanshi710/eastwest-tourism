import React, { useState } from "react";
import "./PlanTrip.css";

const PlanTrip = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <main className="plan-trip-page">

      {/* ================= HERO ================= */}
      <section className="plan-trip-hero">

        <div className="plan-trip-hero-bg"></div>
        <div className="plan-trip-overlay"></div>

        <div className="plan-trip-hero-content">

          <div className="plan-trip-mini-line">
            <span></span>
            EASTWEST ESCAPE
            <span></span>
          </div>

          <span className="plan-trip-kicker">
            PLAN YOUR ESCAPE
          </span>

          <h1>
            Your Journey,
            <br />
            <em>Your Way.</em>
          </h1>

          <p>
            Tell us what you're dreaming about.
            <br />
            We'll turn your travel ideas into a journey
            you'll never forget.
          </p>

          <a href="#trip-form" className="hero-plan-btn">
            Start Planning
            <span>↓</span>
          </a>

        </div>

        <div className="hero-floating-note">
          <span>✦</span>
          MADE AROUND YOU
        </div>

        <div className="hero-scroll">
          <span>SCROLL TO PLAN</span>
          <div className="scroll-line"></div>
        </div>

      </section>


      {/* ================= INTRO ================= */}
      <section className="plan-intro">

        <div className="plan-container">

          <div className="plan-intro-grid">

            <div className="plan-intro-title">

              <span className="plan-section-label">
                LET'S MAKE IT HAPPEN
              </span>

              <h2>
                One Dream.
                <br />
                <strong>One Journey.</strong>
              </h2>

            </div>

            <div className="plan-intro-text">

              <p>
                Every traveller has a different idea of the
                perfect escape. That's why we don't believe in
                one-size-fits-all holidays.
              </p>

              <p>
                Share your preferences with us and our travel
                experts will create an itinerary designed around
                your time, style and budget.
              </p>

              <div className="intro-signature">
                <span>✦</span>
                PERSONALIZED TRAVEL
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FORM SECTION ================= */}
      <section
        className="plan-trip-section"
        id="trip-form"
      >

        <div className="plan-container">

          <div className="plan-form-layout">

            {/* LEFT SIDE */}
            <aside className="plan-form-sidebar">

              <div className="sidebar-number">
                01
              </div>

              <span className="plan-section-label">
                YOUR ESCAPE
              </span>

              <h2>
                Let's build
                <br />
                something
                <br />
                <strong>beautiful.</strong>
              </h2>

              <p>
                A few details are all we need to start
                designing your perfect trip.
              </p>

              <div className="sidebar-features">

                <div>
                  <span>01</span>
                  <strong>Personalized</strong>
                  <small>Built around you</small>
                </div>

                <div>
                  <span>02</span>
                  <strong>Flexible</strong>
                  <small>Your dates & budget</small>
                </div>

                <div>
                  <span>03</span>
                  <strong>Memorable</strong>
                  <small>Experiences that matter</small>
                </div>

              </div>

            </aside>


            {/* FORM */}
            <div className="plan-form-wrapper">

              {submitted ? (

                <div className="form-success">

                  <div className="success-icon">
                    ✓
                  </div>

                  <span>
                    JOURNEY REQUEST RECEIVED
                  </span>

                  <h2>
                    Your adventure
                    <br />
                    <strong>starts here.</strong>
                  </h2>

                  <p>
                    Thank you for sharing your travel dreams.
                    Our team will get in touch with you soon.
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                  >
                    Plan Another Journey →
                  </button>

                </div>

              ) : (

                <form
                  className="plan-trip-form"
                  onSubmit={handleSubmit}
                >

                  <div className="form-top">

                    <div>
                      <span>02 / DETAILS</span>

                      <h3>
                        Tell us about
                        <br />
                        <strong>your trip.</strong>
                      </h3>
                    </div>

                    <div className="form-mark">
                      EW
                    </div>

                  </div>


                  {/* NAME + EMAIL */}
                  <div className="plan-trip-row">

                    <div className="plan-trip-field">

                      <label>
                        <span>01</span>
                        YOUR NAME
                      </label>

                      <input
                        type="text"
                        placeholder="Enter your name"
                        required
                      />

                    </div>

                    <div className="plan-trip-field">

                      <label>
                        <span>02</span>
                        EMAIL ADDRESS
                      </label>

                      <input
                        type="email"
                        placeholder="you@example.com"
                        required
                      />

                    </div>

                  </div>


                  {/* PHONE + REGION */}
                  <div className="plan-trip-row">

                    <div className="plan-trip-field">

                      <label>
                        <span>03</span>
                        PHONE NUMBER
                      </label>

                      <input
                        type="tel"
                        placeholder="+91 00000 00000"
                        required
                      />

                    </div>

                    <div className="plan-trip-field">

                      <label>
                        <span>04</span>
                        TRAVEL REGION
                      </label>

                      <select required defaultValue="">

                        <option value="" disabled>
                          Select region
                        </option>

                        <option value="east">
                          East India
                        </option>

                        <option value="west">
                          West India
                        </option>

                        <option value="both">
                          East + West India
                        </option>

                      </select>

                    </div>

                  </div>


                  {/* TRAVEL TYPE + TRAVELLERS */}
                  <div className="plan-trip-row">

                    <div className="plan-trip-field">

                      <label>
                        <span>05</span>
                        TRAVEL TYPE
                      </label>

                      <select required defaultValue="">

                        <option value="" disabled>
                          Select travel style
                        </option>

                        <option value="family">
                          Family Holiday
                        </option>

                        <option value="couple">
                          Couple Escape
                        </option>

                        <option value="honeymoon">
                          Honeymoon
                        </option>

                        <option value="adventure">
                          Adventure
                        </option>

                        <option value="luxury">
                          Luxury Escape
                        </option>

                        <option value="solo">
                          Solo Travel
                        </option>

                        <option value="friends">
                          Friends Trip
                        </option>

                      </select>

                    </div>

                    <div className="plan-trip-field">

                      <label>
                        <span>06</span>
                        TRAVELLERS
                      </label>

                      <select required defaultValue="">

                        <option value="" disabled>
                          Number of travellers
                        </option>

                        <option value="1">
                          1 Traveller
                        </option>

                        <option value="2">
                          2 Travellers
                        </option>

                        <option value="3-5">
                          3–5 Travellers
                        </option>

                        <option value="6-10">
                          6–10 Travellers
                        </option>

                        <option value="10+">
                          10+ Travellers
                        </option>

                      </select>

                    </div>

                  </div>


                  {/* DATE + BUDGET */}
                  <div className="plan-trip-row">

                    <div className="plan-trip-field">

                      <label>
                        <span>07</span>
                        TRAVEL DATE
                      </label>

                      <input
                        type="date"
                        required
                      />

                    </div>

                    <div className="plan-trip-field">

                      <label>
                        <span>08</span>
                        APPROX. BUDGET
                      </label>

                      <select required defaultValue="">

                        <option value="" disabled>
                          Select budget
                        </option>

                        <option value="under-25">
                          Under ₹25,000
                        </option>

                        <option value="25-50">
                          ₹25,000 – ₹50,000
                        </option>

                        <option value="50-100">
                          ₹50,000 – ₹1 Lakh
                        </option>

                        <option value="100-200">
                          ₹1 – ₹2 Lakh
                        </option>

                        <option value="200+">
                          ₹2 Lakh+
                        </option>

                      </select>

                    </div>

                  </div>


                  {/* DREAM JOURNEY */}
                  <div className="plan-trip-field full-field">

                    <label>
                      <span>09</span>
                      YOUR DREAM JOURNEY
                    </label>

                    <textarea
                      rows="6"
                      placeholder="Tell us where you want to go, what you want to experience, your preferred dates, interests or anything else..."
                    ></textarea>

                  </div>


                  {/* SUBMIT */}
                  <div className="form-bottom">

                    <p>
                      <span>✦</span>
                      Your information is safe with us.
                    </p>

                    <button
                      type="submit"
                      className="plan-trip-submit"
                    >
                      <span>Create My Journey</span>
                      <strong>→</strong>
                    </button>

                  </div>

                </form>

              )}

            </div>

          </div>

        </div>

      </section>


      {/* ================= HOW IT WORKS ================= */}
      <section className="how-plan-works">

        <div className="plan-container">

          <div className="how-plan-heading">

            <span className="plan-section-label">
              HOW IT WORKS
            </span>

            <h2>
              From Idea
              <br />
              <strong>To Escape.</strong>
            </h2>

          </div>


          <div className="how-plan-grid">

            <div className="how-plan-card">

              <span className="how-number">
                01
              </span>

              <div className="how-icon">
                ✦
              </div>

              <h3>
                Tell Us
              </h3>

              <p>
                Share your destination, travel style,
                dates and what you want from your trip.
              </p>

            </div>


            <div className="how-plan-card">

              <span className="how-number">
                02
              </span>

              <div className="how-icon">
                ◇
              </div>

              <h3>
                We Design
              </h3>

              <p>
                Our experts create a thoughtful itinerary
                based around your preferences.
              </p>

            </div>


            <div className="how-plan-card">

              <span className="how-number">
                03
              </span>

              <div className="how-icon">
                ◎
              </div>

              <h3>
                You Explore
              </h3>

              <p>
                Pack your bags, follow the journey and
                create memories worth keeping.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= FINAL CTA ================= */}
      <section className="plan-final-cta">

        <div className="plan-final-overlay"></div>

        <div className="plan-final-content">

          <span>
            EASTWEST ESCAPE
          </span>

          <h2>
            Your Story
            <br />
            <strong>Starts Here.</strong>
          </h2>

          <p>
            The destination is waiting.
            All that's missing is you.
          </p>

          <a href="#trip-form">
            Begin Your Journey ↑
          </a>

        </div>

      </section>

    </main>
  );
};

export default PlanTrip;