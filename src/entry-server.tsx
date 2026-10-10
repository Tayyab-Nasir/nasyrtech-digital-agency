import { renderToString } from "react-dom/server";
import App from "./App";
export { services } from "./content";
export { pages, resolvePage, origin } from "./routes";
export function render(path = "/") { return renderToString(<App path={path} />); }

export { specialties } from "./showcase-content";
export { offerings, offeringLink } from './service-offerings';
export { plansFor, pricingCatalog } from './pricing-data';
