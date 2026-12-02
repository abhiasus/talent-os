import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { AppProvider } from "./context/AppContext.jsx";

import "./assets/style/global.css";
import "./assets/style/sidebar.css";
import "./assets/style/topbar.css";
import "./assets/style/dashboard.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <AppProvider>
    <App />
  </AppProvider>
);