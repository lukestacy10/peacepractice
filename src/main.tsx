import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "./index.css";
import App from "./App";
import { JourneyProvider } from "./state/journey";
import { SocialProvider } from "./state/social";
import { PlayerProvider } from "./state/player";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <JourneyProvider>
        <SocialProvider>
          <PlayerProvider>
            <App />
          </PlayerProvider>
        </SocialProvider>
      </JourneyProvider>
    </HashRouter>
  </React.StrictMode>,
);
