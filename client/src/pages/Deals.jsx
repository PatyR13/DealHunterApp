import { Link } from "react-router-dom";
import { getDeals, voteDeal } from "../api/client";
import { useFetch } from "../hooks/useFetch";
import DealCard from "../components/DealCard";
import Spinner from "../components/Spinner";

export default function Deals() {
  const { data: deals, loading, error, setData } = useFetch(getDeals, []);

  async function handleVote(id, vote) {
    try {
      const updated = await voteDeal(id, vote);
      setData((current) => current.map((d) => (d._id === id ? updated : d)));
    } catch (err) {
      console.error("Vote failed:", err);
    }
  }

  return (
    <div className="album py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>
            All Deals <span className="badge bg-primary">Fetch API</span>
          </h1>
          <Link to="/deals/new" className="btn btn-success btn-lg">
            Add Deal
          </Link>
        </div>

        <div className="alert alert-info" role="alert">
          <i className="bi bi-info-circle"></i> Ta strona ładuje okazje
          dynamicznie za pomocą Fetch API (Client-Side Rendering w React)
        </div>

        {loading && (
          <div className="row">
            <Spinner label="Ładowanie okazji..." />
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle"></i> Error loading deals.
            Czy backend działa na porcie 3000?
          </div>
        )}

        {deals && deals.length === 0 && (
          <p className="text-center">No deals found.</p>
        )}

        {deals && deals.length > 0 && (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
            {deals.map((deal) => (
              <DealCard key={deal._id} deal={deal} onVote={handleVote} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
