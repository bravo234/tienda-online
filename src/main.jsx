import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { CarritoProvider } from "./CarritoContext.jsx";
import "./App.css";

// CarritoProvider "envuelve" la app para que cualquier componente pueda usar el carrito
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CarritoProvider>
      <App />
    </CarritoProvider>
  </React.StrictMode>
);
