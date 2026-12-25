import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { startsLite } from "./components/signal/lite";
import "./index.css";

const root = document.getElementById("root")!;
// Take over the pre-rendered page when it is what this visitor would see; otherwise draw it afresh.
const prerendered = root.hasChildNodes() && document.documentElement.dataset.page !== "missing";
if (prerendered && !window.location.search && !startsLite()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
