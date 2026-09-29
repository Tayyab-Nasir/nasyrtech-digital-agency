import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const html = await readFile("dist/index.html", "utf8");
const documents = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
const organization = documents.find(item => item["@type"] === "Organization");
const faq = documents.find(item => item["@type"] === "FAQPage");
assert.equal(organization.hasOfferCatalog.itemListElement.length, 7);
assert.equal(faq.mainEntity.length, 9);
assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
assert(!/<div id="root"><\/div>/.test(html), "Initial HTML must contain the homepage.");
assert(!html.includes('id="showcase"') && !html.includes("Good is expected."), "Removed second section must not remain in the initial HTML.");
assert(html.includes('href="#possibilities"'), "Hero discovery link must target the next capability section.");
assert.equal((html.match(/class="hero-service-pair"/g) || []).length, 4);
assert(/<div data-motion="off">/.test(html), "The pre-rendered content root must remain readable.");
const required = ["brand guidelines", "packaging design", "merchandise design", "Shopify store design", "Walmart storefront", "eBay store design", "Web app design", "Mobile app design", "game development", "whiteboard animation", "3D product animation", "3D explainer videos", "SaaS product videos", "UGC ad creative", "AI avatar videos", "Google Ads", "email marketing", "cold outreach", "go-to-market strategy", "lead generation", "custom AI solutions", "AI chatbots", "AI voice agents", "WhatsApp bots", "inventory automation", "e-commerce automation"];
for (const term of required) assert(html.toLowerCase().includes(term.toLowerCase()), `Missing crawlable service: ${term}`);
const ids = [...html.matchAll(/id="(service-copy-[^"]+)"[^>]*>/g)];
assert.equal(ids.length, 7);
for (const match of ids) assert(!/\shidden(?:=|\s|>)/.test(match[0]), `Static service copy must be visible: ${match[1]}`);
const schemaOfferings = organization.hasOfferCatalog.itemListElement.reduce((n, category) => n + category.itemListElement.length, 0);
assert.equal(schemaOfferings, 80);
for (const image of ["branding-design", "websites-ecommerce", "apps-products", "marketing-growth", "animation-video", "games-experiences", "ai-automation"]) {
  for (const width of [720,1440,2560,3840]) await access(`dist/images/services/${image}-${width}.webp`);
}
console.log("SEO output verified: one H1/canonical, 7 readable service sections, 80 offerings, 9 FAQs, valid JSON-LD, all responsive images.");
