import { createServer } from "vite";
import { readFile, writeFile } from "node:fs/promises";

// One HTML representation for people and crawlers. The existing React entry
// progressively replaces this complete, readable snapshot with interactive UI.
const server = await createServer({ server: { middlewareMode: true }, appType: "custom", ssr: { noExternal: ["gsap"] } });
try {
  const { render, services } = await server.ssrLoadModule("/src/entry-server.tsx");
  const html = render();
  if (!html.includes("service-copy-ai-automation") || html.includes('inert=""')) {
    // Inert closed image panes/FAQ regions are fine; the root must remain readable.
    if (/^<div[^>]*inert=/.test(html)) throw new Error("Static page root must not be inert.");
    if (!html.includes("service-copy-ai-automation")) throw new Error("AI service content missing.");
  }
  const origin = "https://nasyrtech.tayyab-nasir007.chatgpt.site";
  const schema = {
    "@context": "https://schema.org", "@type": "Organization", "@id": `${origin}/#organization`,
    name: "NasyrTech", url: `${origin}/`, logo: `${origin}/images/nasyrtech-logo.png`,
    description: "Creative digital agency for branding, websites, apps, games, animation, marketing and custom AI automation.",
    hasOfferCatalog: { "@type": "OfferCatalog", name: "NasyrTech services", itemListElement: services.map(service => ({
      "@type": "OfferCatalog", name: service.title, itemListElement: service.items.map(name => ({
        "@type": "Offer", itemOffered: { "@type": "Service", name, provider: { "@id": `${origin}/#organization` } }
      }))
    })) }
  };
  const template = await readFile("dist/index.html", "utf8");
  if (!template.includes('<div id="root"></div>')) throw new Error("Expected clean Vite output before prerendering.");
  const result = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,"\\u003c")}</script>`);
  await writeFile("dist/index.html", result);
  console.log(`Pre-rendered homepage: ${services.length} service categories, ${services.reduce((n,s)=>n+s.items.length,0)} offerings; ${Buffer.byteLength(result)} bytes.`);
} finally { await server.close(); }
