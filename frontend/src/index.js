import React from "react";
import ReactDOM from "react-dom/client"; // ✅ important
import App from "./App";

// create a root
const root = ReactDOM.createRoot(document.getElementById("root"));

// render your app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
