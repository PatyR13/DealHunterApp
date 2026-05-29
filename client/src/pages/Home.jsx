import { Link } from "react-router-dom";
import CatFactWidget from "../components/CatFactWidget";

export default function Home() {
  return (
    <>
      <div className="px-4 py-5 my-5 text-center">
        <i className="bi bi-tags-fill text-primary" style={{ fontSize: "4rem" }}></i>
        <h1 className="display-5 fw-bold text-body-emphasis">
          Welcome to DealHunter
        </h1>
        <div className="col-lg-6 mx-auto">
          <p className="lead mb-4">
            Discover and share the hottest deals on the internet! Vote for your
            favorite bargains, track prices, and never miss a great offer again.
          </p>
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <Link to="/deals" className="btn btn-primary btn-lg px-4 gap-3">
              Browse Deals
            </Link>
          </div>
        </div>
      </div>

      <div className="row g-4 py-5 row-cols-1 row-cols-md-3">
        <Feature
          icon="bi-fire"
          title="Hot Deals"
          text="Community-voted deals with temperature ratings. The hotter the deal, the better the bargain!"
        />
        <Feature
          icon="bi-people"
          title="Community Driven"
          text="Real people sharing real deals. Vote, comment, and help others save money."
        />
        <Feature
          icon="bi-bell"
          title="Never Miss Out"
          text="Get notified about the best deals in categories you care about. Stay ahead of the crowd!"
        />
      </div>

      <CatFactWidget />

      <div className="px-4 py-5 my-5 text-center bg-light rounded-3">
        <h2 className="display-6 fw-bold text-body-emphasis">
          Ready to Start Saving?
        </h2>
        <div className="col-lg-6 mx-auto">
          <p className="lead mb-4">
            Join thousands of smart shoppers who save money every day with
            DealHunter.
          </p>
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <Link to="/deals" className="btn btn-primary btn-lg px-4">
              Explore Deals Now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="col d-flex align-items-start">
      <div
        className="icon-square text-body-emphasis bg-body-secondary d-inline-flex align-items-center justify-content-center fs-4 flex-shrink-0 me-3"
        style={{ width: "3rem", height: "3rem", borderRadius: "0.75rem" }}
      >
        <i className={`bi ${icon}`}></i>
      </div>
      <div>
        <h3 className="fs-2 text-body-emphasis">{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}
