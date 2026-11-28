import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Moved } from "./Moved";
import "./lib/theme";
import "./styles.css";

// The last release: Finance Path moved into Knowledge Hub (src/Moved.tsx). No sync loop, no recurring items, no rate.

// Offline launch from the Home Screen. Production only, so dev reloads stay fresh.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("./sw.js").catch(() => {}); });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Moved />
  </StrictMode>,
);
