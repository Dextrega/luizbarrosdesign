import { renderToString } from "react-dom/server";
import App from "./App";
import { __prerenderRoute, type Route } from "./lib/route";

/** Used only by scripts/postbuild.mjs to write crawler-readable HTML into dist/. The browser replaces it on load. */
export function render(route: Route) {
  __prerenderRoute(route);
  return renderToString(<App />);
}
