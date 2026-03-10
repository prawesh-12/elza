import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2800,
          style: {
            borderRadius: "16px",
            padding: "12px 14px",
            border: "1px solid #E5E7EB",
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
