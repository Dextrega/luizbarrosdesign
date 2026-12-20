import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource/source-serif-4/400-italic.css";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
import { initAnalytics } from "./lib/analytics";

createRoot(document.getElementById("root")!).render(<App />);

initAnalytics();
