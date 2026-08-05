import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/event.css";
import "./styles/sponsors.css";
import "./styles/program.css";
import "./styles/people.css";
import "./styles/materials.css";
import "./styles/live-stream.css";
import "./styles/gallery.css";
import "./styles/light-theme.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
