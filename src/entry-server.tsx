import { renderToString } from "react-dom/server";
import App from "./App";
export { services } from "./content";
export function render() { return renderToString(<App />); }
