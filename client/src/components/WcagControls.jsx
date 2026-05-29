import { useWcag } from "../context/WcagContext";

export default function WcagControls() {
  const { setFontSize, resetFontSize, toggleContrast } = useWcag();

  return (
    <div
      className="site-divider px-3"
      style={{ paddingTop: ".7rem", paddingBottom: ".7rem" }}
    >
      <div
        className="page-options font-normal color-normal"
        aria-label="Zmiana wielkości czcionki:"
        id="page-options"
      >
        <button
          className="font-btn"
          onClick={() => setFontSize("font-normal")}
          title="Czcionka średnia"
          aria-label="Czcionka średnia"
        >
          <i className="bi bi-type" style={{ fontSize: "0.9rem" }}></i>
        </button>

        <button
          className="font-btn"
          onClick={() => setFontSize("font-bigger")}
          title="Czcionka duża"
          aria-label="Czcionka duża"
        >
          <i className="bi bi-type" style={{ fontSize: "1.1rem" }}></i>
        </button>

        <button
          className="font-btn"
          onClick={() => setFontSize("font-biggest")}
          title="Czcionka bardzo duża"
          aria-label="Czcionka bardzo duża"
        >
          <i className="bi bi-type" style={{ fontSize: "1.3rem" }}></i>
        </button>

        <button
          className="font-btn"
          onClick={resetFontSize}
          title="Resetuj do domyślnej"
          aria-label="Resetuj do domyślnej"
        >
          <i className="bi bi-arrow-counterclockwise"></i>
        </button>

        <button
          className="contrast-btn"
          onClick={toggleContrast}
          title="Przełącz tryb wysokiego kontrastu"
          aria-label="Przełącz tryb wysokiego kontrastu"
        >
          <i className="bi bi-circle-half"></i>
        </button>
      </div>
    </div>
  );
}
