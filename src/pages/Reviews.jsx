import React from "react";
import "./Reviews.css";

const Reviews = () => {
  const reviews = [
    {
      name: "Ananya Sharma",
      location: "Mumbai, India",
      rating: "★★★★★",
      text: "EastWest Escape made our Rajasthan journey absolutely beautiful. Everything was perfectly planned and the experience felt very personal.",
    },
    {
      name: "Rahul Mehta",
      location: "Delhi, India",
      rating: "★★★★★",
      text: "From the first conversation to the final day of our trip, everything was smooth. The destinations and hotels were excellent.",
    },
    {
      name: "Priya Kapoor",
      location: "Bengaluru, India",
      rating: "★★★★★",
      text: "Our Meghalaya trip was unforgettable. EastWest Escape helped us discover places we would never have found ourselves.",
    },
    {
      name: "Arjun Malhotra",
      location: "Pune, India",
      rating: "★★★★★",
      text: "A wonderful travel experience. The itinerary was flexible, beautiful and exactly suited to what we wanted.",
    },
    {
      name: "Neha Verma",
      location: "Jaipur, India",
      rating: "★★★★★",
      text: "Loved every part of our Goa escape. The team was responsive and made the entire journey completely stress-free.",
    },
    {
      name: "Karan Singh",
      location: "Chandigarh, India",
      rating: "★★★★★",
      text: "EastWest Escape truly understands how to create meaningful travel experiences. Highly recommended.",
    },
  ];

  return (
    <main className="reviews-page">

      {/* HERO */}
      <section className="reviews-hero">

        <div className="reviews-hero-overlay"></div>

        <div className="reviews-hero-content">

          <span>TRAVELLER STORIES</span>

          <h1>
            Journeys
            <br />
            <strong>They Remember.</strong>
          </h1>

          <p>
            Real stories from travellers who explored India
            with EastWest Escape.
          </p>

        </div>

      </section>

      {/* INTRO */}
      <section className="reviews-intro">

        <div className="reviews-container">

          <div className="reviews-intro-grid">

            <div>
              <span className="reviews-label">
                TRAVELLER LOVE
              </span>

              <h2>
                More Than
                <br />
                <strong>A Trip.</strong>
              </h2>
            </div>

            <div className="reviews-intro-text">

              <p>
                We believe a great journey isn't only about
                where you go. It's about how you feel while
                you're there. Here's what some of our travellers
                have to say about their EastWest Escape.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* RATING */}
      <section className="reviews-rating-section">

        <div className="reviews-rating-card">

          <div className="reviews-rating-number">
            4.9
          </div>

          <div className="reviews-rating-stars">
            ★★★★★
          </div>

          <p>
            Average traveller rating
          </p>

          <span>
            Based on 500+ journeys
          </span>

        </div>

      </section>

      {/* REVIEWS */}
      <section className="reviews-list-section">

        <div className="reviews-container">

          <div className="reviews-section-heading">

            <span className="reviews-label">
              TRAVELLER STORIES
            </span>

            <h2>
              Words From
              <br />
              <strong>The Road.</strong>
            </h2>

          </div>

          <div className="reviews-grid">

            {reviews.map((review, index) => (
              <article
                className="review-card"
                key={index}
              >

                <div className="review-top">

                  <span className="review-quote">
                    “
                  </span>

                  <span className="review-stars">
                    {review.rating}
                  </span>

                </div>

                <p className="review-text">
                  {review.text}
                </p>

                <div className="review-author">

                  <div className="review-avatar">
                    {review.name.charAt(0)}
                  </div>

                  <div>

                    <h3>
                      {review.name}
                    </h3>

                    <span>
                      {review.location}
                    </span>

                  </div>

                </div>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="reviews-cta">

        <div className="reviews-cta-content">

          <span className="reviews-label">
            YOUR STORY COULD BE NEXT
          </span>

          <h2>
            Ready For
            <br />
            <strong>Your Escape?</strong>
          </h2>

          <p>
            Start planning a journey you'll remember for years.
          </p>

          <a href="/plan-trip">
            Plan My Trip →
          </a>

        </div>

      </section>

    </main>
  );
};

export default Reviews;