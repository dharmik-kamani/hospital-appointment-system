import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

// Global Fetch Interceptor to handle Invalid/Expired Token (401)
const { fetch: originalFetch } = window;
window.fetch = async (...args) => {
  const response = await originalFetch(...args);
  if (response.status === 401) {
    try {
      const clonedResponse = response.clone();
      const data = await clonedResponse.json();
      if (data && (data.message === "Invalid or expired token" || data.message === "Token required")) {
        // Clear expired credentials
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        
        // Redirect to login page after current alerts clear
        setTimeout(() => {
          window.location.href = "/";
        }, 100);
      }
    } catch (e) {
      // Ignore if response is not JSON
    }
  }
  return response;
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
