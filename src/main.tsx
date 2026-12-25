import { createRoot, hydrateRoot } from "react-dom/client";
import App, { basename } from "./App.tsx";
import { startsLite } from "./components/signal/lite";
import { handParts } from "./components/stage/handParts";
import "./index.css";

const root = document.getElementById("root")!;
const lite = startsLite();
// The opening hand is modelled in a worker, so it can begin while the page itself is still starting.
if (!lite && window.location.pathname.replace(/\/$/, "") === basename) void handParts();

// Take over the pre-rendered page when it is what this visitor would see; otherwise draw it afresh.
const prerendered = root.hasChildNodes() && document.documentElement.dataset.page !== "missing";
if (!prerendered) createRoot(root).render(<App />);
// The finished page is painted first; starting the app would hold that up.
else requestAnimationFrame(() => setTimeout(() => {
  if (!window.location.search && !lite) hydrateRoot(root, <App />);
  else createRoot(root).render(<App />);
}));
