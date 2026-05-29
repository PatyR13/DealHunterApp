import { NavLink } from "react-router-dom";
import WcagControls from "./WcagControls";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " active fw-bold" : "");

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4 sticky-top shadow-sm">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">
          Deal Hunter
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className={linkClass} to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={linkClass} to="/deals" end>
                Deals (Fetch API)
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={linkClass} to="/deals/new">
                Add Deal
              </NavLink>
            </li>
          </ul>

          <WcagControls />
        </div>
      </div>
    </nav>
  );
}
