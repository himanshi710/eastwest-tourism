import { useState } from "react";
import { Link } from "react-router-dom";
import "./DestinationCard.css";

const DestinationCard = ({
  image,
  region,
  location,
  title,
  description,
  link = "/destinations",
}) => {
  const [saved, setSaved] = useState(false);

  return (
    <article className="destination-card">

      {/* ================= IMAGE ================= */}
      <div className="destination-image">

        <img src={image} alt={title} />

        {/* Dark image overlay */}
        <div className="destination-overlay"></div>

        {/* Top region */}
        <div className="destination-top">

          <span className="destination-region">
            {region}
          </span>

          <button
            className={`destination-heart ${saved ? "saved" : ""}`}
            onClick={() => setSaved(!saved)}
            aria-label="Save destination"
          >
            {saved ? "♥" : "♡"}
          </button>

        </div>

        {/* Image bottom info */}
        <div className="destination-image-info">

          <span className="destination-number">
            DISCOVER
          </span>

          <span className="destination-location-image">
            <span>⌖</span>
            {location}
          </span>

        </div>

      </div>


      {/* ================= CONTENT ================= */}
      <div className="destination-content">

        <div className="destination-heading">

          <span className="destination-small-title">
            YOUR NEXT ESCAPE
          </span>

          <h3>{title}</h3>

        </div>


        <p>{description}</p>


        {/* Bottom */}
        <div className="destination-bottom">

          <Link to={link} className="destination-link">
            <span>Explore</span>

            <span className="destination-arrow">
              ↗
            </span>
          </Link>

          <span className="destination-line"></span>

        </div>

      </div>

    </article>
  );
};

export default DestinationCard;