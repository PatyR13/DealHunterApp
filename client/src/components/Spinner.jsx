export default function Spinner({ label = "Ładowanie..." }) {
  return (
    <div className="col-12 text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2">{label}</p>
    </div>
  );
}
