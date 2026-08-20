import { Link } from "react-router-dom";
import "./PackageCard.css";

const PackageCard = ({
  image,
  region,
  duration,
  title,
  description,
  price,
  oldPrice,
  rating = "4.9",
}) => {
  return (
    <article className="package-card">

      {/* Image */}
      <div className="package-image">

        <img src={image} alt={title} />

        <span className="package-region">
          {region}
        </span>

        <div className="package-duration">
          <span>◷</span>
          {duration}
        </div>

      </div>

      {/* Content */}
      <div className="package-content">

        <div className="package-rating">
          <span>★★★★★</span>
          <strong>{rating}</strong>
          <small>Traveler Rating</small>
        </div>

        <h3>{title}</h3>

        <p>{description}</p>

        <div className="package-bottom">

          <div className="package-price">
            <small>Starting from</small>

            <div>
              <strong>{price}</strong>

              {oldPrice && (
                <del>{oldPrice}</del>
              )}
            </div>

            <span>per person</span>
          </div>

          <Link
            to="/contact"
            className="package-btn"
          >
            View Trip
            <span>→</span>
          </Link>

        </div>

      </div>

    </article>
  );
};

export default PackageCard;