import { useParams, Link } from "react-router-dom";
import { getDeal, voteDeal } from "../api/client";
import { useFetch } from "../hooks/useFetch";
import Spinner from "../components/Spinner";
import { timeAgo } from "../utils/time";

export default function DealDetail() {
  const { id } = useParams();
  const { data: deal, loading, error, setData } = useFetch(
    () => getDeal(id),
    [id]
  );

  async function handleVote(vote) {
    try {
      const updated = await voteDeal(id, vote);
      setData(updated);
    } catch (err) {
      console.error("Vote failed:", err);
    }
  }

  if (loading) return <Spinner label="Ładowanie okazji..." />;

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <i className="bi bi-exclamation-triangle"></i> Nie znaleziono okazji.{" "}
        <Link to="/deals" className="alert-link">
          Wróć do listy
        </Link>
      </div>
    );
  }

  if (!deal) return null;

  let badge = <span className="badge bg-secondary fs-5">Neutral</span>;
  let borderClass = "";
  if (deal.score > 10) {
    badge = <span className="badge bg-danger fs-5">Hot 🔥</span>;
    borderClass = "border-danger";
  } else if (deal.score < -10) {
    badge = <span className="badge bg-info text-dark fs-5">Cold ❄️</span>;
    borderClass = "border-info";
  }

  const comments = deal.comments ? [...deal.comments].reverse() : [];

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className={`card mb-4 ${borderClass}`}>
          {deal.imageUrl && (
            <img
              src={deal.imageUrl}
              className="card-img-top"
              alt={deal.title}
              style={{ maxHeight: "400px", objectFit: "cover" }}
            />
          )}
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start">
              <h2 className="card-title">{deal.title}</h2>
              <div>
                {badge}
                <span className="badge bg-primary fs-5 ms-2">
                  {deal.score} pts
                </span>
              </div>
            </div>

            <h5 className="text-muted mb-3">{deal.category}</h5>
            <p className="card-text lead">{deal.description}</p>

            <div className="d-flex align-items-center mb-3">
              <button
                type="button"
                className="btn btn-link p-0 text-decoration-none vote-btn"
                aria-label="Upvote"
                onClick={() => handleVote("up")}
              >
                <i className="bi bi-caret-up-fill fs-4"></i>
              </button>
              <span className="temperature mx-2">{deal.score}°</span>
              <button
                type="button"
                className="btn btn-link p-0 text-decoration-none vote-btn"
                aria-label="Downvote"
                onClick={() => handleVote("down")}
              >
                <i className="bi bi-caret-down-fill fs-4"></i>
              </button>
            </div>

            <hr />

            <div className="d-flex justify-content-between align-items-center">
              <small className="text-muted">
                Added on {new Date(deal.dateAdded).toLocaleDateString()}
              </small>
              <Link to="/deals" className="btn btn-outline-secondary">
                Back to Deals
              </Link>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h4 className="mb-0">
              <i className="bi bi-chat-left-text"></i> Comments{" "}
              <span className="badge bg-secondary">{comments.length}</span>
            </h4>
          </div>
          <div className="card-body">
            {comments.length > 0 ? (
              <div className="comments-list">
                {comments.map((comment, i) => (
                  <div className="card mb-3" key={i}>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <h6 className="mb-0">
                          <i className="bi bi-person-circle"></i>{" "}
                          <strong>{comment.author}</strong>
                        </h6>
                        <small className="text-muted">
                          {timeAgo(comment.dateAdded)} ago
                        </small>
                      </div>
                      <p className="mb-0">{comment.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted text-center">
                <i className="bi bi-chat"></i> No comments yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
