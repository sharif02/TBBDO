import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { MotionConfig } from "motion/react";
import "@fontsource-variable/anek-bangla";
import "@fontsource-variable/baloo-da-2";
import "./index.css";
import App from "./App";
import { DonorsProvider } from "./context/DonorsContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <MotionConfig reducedMotion="user">
        <DonorsProvider>
          <App />
        </DonorsProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
