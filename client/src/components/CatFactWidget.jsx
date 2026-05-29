import { getCatFact } from "../api/client";
import { useFetch } from "../hooks/useFetch";

export default function CatFactWidget() {
  const { data, loading, error, refetch } = useFetch(getCatFact, []);

  return (
    <div className="card shadow-sm my-5">
      <div className="card-body">
        <h5 className="card-title">
          <i className="bi bi-lightbulb text-warning"></i> Losowa ciekawostka
          (open API)
        </h5>
        {loading && <p className="text-muted mb-0">Ładowanie…</p>}
        {error && (
          <p className="text-danger mb-0">Nie udało się pobrać ciekawostki.</p>
        )}
        {data && <p className="card-text fst-italic">„{data.fact}”</p>}
        <button
          type="button"
          className="btn btn-sm btn-outline-primary"
          onClick={refetch}
          disabled={loading}
        >
          <i className="bi bi-arrow-clockwise"></i> Nowa ciekawostka
        </button>
        <p className="text-muted mt-2 mb-0">
          <small>Źródło: catfact.ninja — pobrane przez Fetch API</small>
        </p>
      </div>
    </div>
  );
}
