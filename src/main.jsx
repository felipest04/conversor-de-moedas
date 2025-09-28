import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { RatesProvider } from "./context/RatesContext";

// ponto de entrada do react, envolve o App com o RatesProvider - fornecendo as taxas
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RatesProvider>
      <App />
    </RatesProvider>
  </React.StrictMode>
);
