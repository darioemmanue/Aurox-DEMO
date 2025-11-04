import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "./context/authContext.jsx"; // Ajusta la ruta
import { SalesOrderProvider } from "./context/salesOrderContext.jsx";
import "./css/index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <SalesOrderProvider>
        <App />
      </SalesOrderProvider>
    </AuthProvider>
  </StrictMode>
);
