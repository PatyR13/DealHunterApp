import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Deals from "./pages/Deals";
import DealDetail from "./pages/DealDetail";
import AddDeal from "./pages/AddDeal";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/deals/new" element={<AddDeal />} />
          <Route path="/deals/:id" element={<DealDetail />} />
          <Route
            path="*"
            element={<h1 className="text-center py-5">404 — Not Found</h1>}
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
