import { useState } from "react";
import { Link } from "react-router-dom";
import Placeholder from "./Placeholder";
import { timeAgo, temperatureClass } from "../utils/time";

export default function DealCard({ deal, onVote }) {
  const [imgError, setImgError] = useState(false);

  const tempClass = temperatureClass(deal.score);

  let badge = (
    <span className="badge bg-secondary fs-6 px-3 py-2">Neutral</span>
  );
  if (deal.score > 10) {
    badge = <span className="badge bg-danger fs-6 px-3 py-2">Hot 🔥</span>;
  } else if (deal.score < -10) {
    badge = (
      <span className="badge bg-info text-dark fs-6 px-3 py-2">Cold ❄️</span>
    );
  }

  const showImage = deal.imageUrl && !imgError;

  return (
    <div className="col">
      <div className="card shadow-sm">
        <Link to={`/deals/${deal._id}`} className="text-decoration-none">
          <div className="position-relative">
            {showImage ? (
              <img
                src={deal.imageUrl}
                className="card-img-top deal-image"
                alt={deal.title}
                onError={() => setImgError(true)}
              />
            ) : (
              <Placeholder />
            )}
            <div className="position-absolute top-0 end-0 m-2">{badge}</div>
            <div className="position-absolute top-0 start-0 m-2">
              <span className="badge bg-dark fs-6 px-3 py-2">
                {deal.category || "Other"}
              </span>
            </div>
          </div>
        </Link>
        <div className="card-body">
          <h5 className="card-title">{deal.title}</h5>
          <p className="card-text">{deal.description}</p>
          <div className="d-flex justify-content-between align-items-center">
            <div className="btn-group">
              <Link
                to={`/deals/${deal._id}`}
                className="btn btn-sm btn-outline-secondary"
              >
                View
              </Link>
            </div>

            <div className="d-flex align-items-center">
              <button
                type="button"
                className="btn btn-link p-0 text-decoration-none vote-btn"
                aria-label="Upvote"
                onClick={() => onVote(deal._id, "up")}
              >
                <i className="bi bi-caret-up-fill fs-5"></i>
              </button>
              <span className={`temperature ${tempClass}`}>{deal.score}°</span>
              <button
                type="button"
                className="btn btn-link p-0 text-decoration-none vote-btn"
                aria-label="Downvote"
                onClick={() => onVote(deal._id, "down")}
              >
                <i className="bi bi-caret-down-fill fs-5"></i>
              </button>
            </div>

            <small className="text-muted">{timeAgo(deal.dateAdded)}</small>
          </div>
        </div>
      </div>
    </div>
  );
}
