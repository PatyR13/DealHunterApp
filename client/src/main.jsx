import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { WcagProvider } from "./context/WcagContext";

import "./styles/style.css";
import "./styles/wcag.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <WcagProvider>
        <App />
      </WcagProvider>
    </BrowserRouter>
  </React.StrictMode>
);
