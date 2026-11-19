import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";

const html = await readFile("dist/client/index.html", "utf8");
const documents = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
const organization = documents.find(item => item["@type"] === "Organization");
const faq = documents.find(item => item["@type"] === "FAQPage");
assert.equal(organization.hasOfferCatalog.itemListElement.length, 7);
assert.equal(faq.mainEntity.length, 9);
assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
assert(!/<div id="root"><\/div>/.test(html), "Initial HTML must contain the homepage.");
assert(!html.includes('id="showcase"') && !html.includes("Good is expected."), "Removed second section must not remain in the initial HTML.");
assert(html.includes('href="#work"'), "Hero discovery link must target the featured work.");
assert.equal((html.match(/class="hero-service-pair"/g) || []).length, 4);
assert(/<div data-motion="off">/.test(html), "The pre-rendered content root must remain readable.");
const required = ["brand guidelines", "packaging design", "merchandise design", "Shopify store design", "Walmart storefront", "eBay store design", "Web app design", "Mobile app design", "game development", "whiteboard animation", "3D product animation", "3D explainer videos", "SaaS product videos", "UGC ad creative", "AI avatar videos", "Google Ads", "email marketing", "cold outreach", "go-to-market strategy", "lead generation", "custom AI solutions", "AI chatbots", "AI voice agents", "WhatsApp bots", "inventory automation", "e-commerce automation"];
for (const term of required) assert(html.toLowerCase().includes(term.toLowerCase()), `Missing crawlable service: ${term}`);
const ids = [...html.matchAll(/id="(service-copy-[^"]+)"[^>]*>/g)];
assert.equal(ids.length, 7);
for (const match of ids) assert(!/\shidden(?:=|\s|>)/.test(match[0]), `Static service copy must be visible: ${match[1]}`);
const schemaOfferings = organization.hasOfferCatalog.itemListElement.reduce((n, category) => n + category.itemListElement.length, 0);
assert.equal(schemaOfferings, 81);
for (const image of ["branding-design", "websites-ecommerce", "apps-products", "marketing-growth", "animation-video", "games-experiences", "ai-automation"]) {
  for (const width of [720,1440,2560,3840]) await access(`dist/client/images/services/${image}-${width}.webp`);
}
console.log("SEO output verified: one H1/canonical, 7 readable service sections, 81 offerings, 9 FAQs, valid JSON-LD, all responsive images.");

const routes = JSON.parse(await readFile("dist/client/route-manifest.json", "utf8"));
assert.equal(routes.length, 125, "The locations directory, Toronto service page and existing routes must ship.");
const torontoPath = '/services/explainer-videos-toronto/';
const pageHtml = new Map(await Promise.all(routes.map(async route => [route.path, await readFile(route.path === "/" ? "dist/client/index.html" : `dist/client${route.path}index.html`, "utf8")])));
const toronto = pageHtml.get(torontoPath);
assert(toronto.includes('Explainer videos for Toronto businesses') && toronto.includes('remotely'));
assert(toronto.includes('service=animation-video&amp;offering=animated-explainer-videos#project-brief'));
assert(pageHtml.get('/services/animated-explainer-videos/').includes(`href="${torontoPath}"`));
const torontoSchema = [...toronto.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
const marketService = torontoSchema.find(item => item.mainEntity?.['@type'] === 'Service').mainEntity;
assert.deepEqual(marketService.areaServed, { '@type': 'City', name: 'Toronto' });
assert(!/LocalBusiness|GeoCoordinates/.test(toronto), 'The Toronto service must not imply a customer-facing storefront.');
const servicesIndex = pageHtml.get('/services/');
assert(!servicesIndex.includes('Find your') && !servicesIndex.includes('next direction.'), 'Removed services directory must not return.');
assert.equal((servicesIndex.match(/data-service-family=/g) || []).length, 7, 'All seven service families must appear in the bento index.');
assert.equal((servicesIndex.match(/<a\b[^>]*class="[^"]*\bservice-bento-link\b[^"]*"/g) || []).length, 85, 'All specific offerings must remain crawlable bento links.');
const titles = new Set();
const base = "https://www.nasyrtech.com";
let checkedLinks = 0;
for (const route of routes) {
  const document = pageHtml.get(route.path);
  assert.equal((document.match(/<h1[\s>]/g) || []).length, 1, `${route.path}: one H1`);
  assert.equal((document.match(/rel="canonical"/g) || []).length, 1, `${route.path}: one canonical`);
  assert(document.includes(`href="${base}${route.path}"`), `${route.path}: correct canonical`);
  const title = document.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), `${route.path}: unique title`);
  titles.add(title);
  assert(!document.includes('<div id="root"></div>'), `${route.path}: readable initial content`);
  assert(/<a[^>]*class="lucky-brand"[^>]*href="\/contact\/"/.test(document), `${route.path}: footer brand cube must link to Contact`);
  const ids = [...document.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, `${route.path}: unique element IDs`);
  for (const match of document.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
  for (const match of document.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;", "&"), base + route.path);
    if (url.origin !== base) continue;
    if (/\.(mp4|webp|png|pdf)$/.test(url.pathname)) {
      await access(`dist/client${url.pathname}`);
      checkedLinks++;
      continue;
    }
    const target = pageHtml.get(url.pathname);
    assert(target, `${route.path}: missing destination ${url.pathname}`);
    if (url.hash) assert(target.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${route.path}: missing fragment ${url.pathname}${url.hash}`);
    checkedLinks++;
  }
}
const sitemap = await readFile("dist/client/sitemap.xml", "utf8");
for (const route of routes) assert(sitemap.includes(`<loc>${base}${route.path}</loc>`));
assert((await readFile("dist/client/404.html", "utf8")).includes('content="noindex,follow"'));
console.log(`Routes verified: ${routes.length} unique documents, ${checkedLinks} internal links, sitemap and 404.`);

assert.equal(routes.filter(route=>route.kind==='specialty').length,12);
assert.equal(routes.filter(route=>route.kind==='case').length,24);
for(const route of routes.filter(route=>['service','specialty','offering'].includes(route.kind))) {
  const document=pageHtml.get(route.path);
  assert(document.includes('application/ld+json'), `${route.path}: structured data`);
  assert(document.includes('FAQPage'), `${route.path}: service-specific questions`);
  assert(document.includes('contact/?service='), `${route.path}: preselected brief destination`);
}
for(const concept of ['vora','forme','play','orbit','pulse','relay','signal','lumen','kinetic','brandkit','animation','studio','nasyrtech-studio','nasyrtech-stationery','nasyrtech-merch','nasyrtech-packaging']) {
  for(const width of [720,1440,2560,3840]) await access(`dist/client/images/generated/${concept}-${width}.webp`);
}
for(const film of ['studio','product','material']) for(const quality of ['hd','4k']) await access(`dist/client/videos/nasyrtech-${film}-${quality}.mp4`);
for(const withdrawn of ['videos/nasyrtech-explainer-hd.mp4','videos/nasyrtech-explainer-4k.mp4','videos/nasyrtech-explainer-mobile-hd.mp4','videos/nasyrtech-explainer-mobile-4k.mp4','images/ai-explainer-poster.webp','images/ai-explainer-mobile-poster.webp']) {
  await assert.rejects(access(`dist/client/${withdrawn}`), {code:'ENOENT'}, `Withdrawn media must not ship: ${withdrawn}`);
}
assert(pageHtml.get('/portfolio/').includes('FastestVPN')&&pageHtml.get('/portfolio/').includes('Zoox')&&pageHtml.get('/portfolio/').includes('/case-studies/animation-philips/'));
assert(!pageHtml.get('/portfolio/').includes('portfolio-film-after-work')&&!pageHtml.get('/portfolio/').includes('NasyrTech / motion reel'),'Portfolio closing reel must be removed.');
for(const [route,document] of pageHtml) {
 assert(!/personal (?:project|work|animation|authorship)|\bFRAG\b|Liquid Animations|Watch on Vimeo/i.test(document),`${route}: removed attribution must not ship`);
 assert(!/<a\b[^>]*href="[^"]*(?:vimeo\.com|frag-games|liquidanimations)/i.test(document),`${route}: no external watch or publisher links`);
}
for(const category of organization.hasOfferCatalog.itemListElement)for(const offer of category.itemListElement){const destination=new URL(offer.itemOffered.url).pathname;assert(pageHtml.has(destination),`Missing dedicated service page: ${offer.itemOffered.name}`);assert(html.includes(`href="${destination}"`),`Homepage offering must be linked: ${offer.itemOffered.name}`);}
for(const slug of ['logo-design','website-design','google-ads-ppc','flutter-app-development','ai-chatbots','ai-voice-agents','whatsapp-automation','seo'])assert(pageHtml.has(`/services/${slug}/`),`Required service ${slug}`);
assert.equal(routes.filter(r=>r.kind==='offering').length,73);
const pricing=pageHtml.get('/pricing/');assert(pricing.includes('USD / one-time project')&&pricing.includes('Focused')&&pricing.includes('Complete')&&pricing.includes('Connected'),'Priced package cards must be present.');assert.equal((pricing.match(/id="pricing-category-/g)||[]).length,7);assert(pricing.includes('package=Focused')&&pricing.includes('package=Complete')&&pricing.includes('package=Connected'),'Package choices must enter the brief.');
for(const [route,document] of pageHtml) assert(!/custom[- ]quote/i.test(document),`${route}: obsolete custom-quote pricing must not ship`);
const packageSchema=JSON.parse([...pricing.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)][0][1]).mainEntity;
assert.equal(packageSchema['@type'],'OfferCatalog');assert.equal(packageSchema.itemListElement.length,85,'Every specific service must have numeric prices');
let pricedPackages=0;
for(const category of packageSchema.itemListElement){
 const packagePrices=category.itemListElement;
 assert.equal(packagePrices.length,3,`${category.name}: three package levels`);
 let previous=0;
 for(const offer of packagePrices){
  assert.equal(offer.priceCurrency,'USD');assert(Number.isFinite(offer.price)&&offer.price>previous,`${offer.name}: valid ascending USD price`);previous=offer.price;
  assert(['month','project','one-time setup'].includes(offer.priceSpecification.unitText),`${offer.name}: billing period`);
  assert(offer.description.length>150,`${offer.name}: defined package scope`);pricedPackages++;
 }
 const destination=new URL(category.url).pathname;
 const document=pageHtml.get(destination);assert(document,`${category.name}: dedicated service document`);
 const serviceSchema=[...document.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1])).find(item=>item.mainEntity?.['@type']==='Service');
 assert.deepEqual(serviceSchema.mainEntity.offers.map(offer=>[offer.price,offer.priceCurrency,offer.priceSpecification.unitText]),packagePrices.map(offer=>[offer.price,offer.priceCurrency,offer.priceSpecification.unitText]),`${destination}: service prices must match pricing catalog`);
}
assert.equal(pricedPackages,255);
for(const [slug,billing] of [['seo','month'],['social-media-management','month'],['website-design','project'],['2d-animation','project'],['ai-chatbots','one-time setup']]) {
 const category=packageSchema.itemListElement.find(item=>new URL(item.url).pathname===`/services/${slug}/`);
 assert(category.itemListElement.every(offer=>offer.priceSpecification.unitText===billing),`${slug}: correct billing cadence`);
}
console.log(`Pricing verified: ${pricedPackages} numeric USD packages across 85 services; correct billing periods and matching service-page offers.`);
for (const [slug, live] of [['tesla-cybertruck','https://tesla-3d.framer.website/'],['cdrc','https://cdrc-design-studio.netlify.app/']]) {
  const page = pageHtml.get(`/case-studies/${slug}/`);
  assert(page.includes(`href="${live}"`), `${slug}: live project destination`);
  assert(page.includes('"creativeWorkStatus":"Completed"'), `${slug}: truthful completed-work schema`);
  assert(page.includes('The delivery.'), `${slug}: completed scope is visible`);
  assert(!page.includes('An independent exploration of what a brand could become.'), `${slug}: no concept-only brief`);
}
const actualMedia = JSON.parse(await readFile('assets/completed-projects/manifest.json','utf8'));
for (const asset of actualMedia) for (const file of asset.outputs) { await access(file.replace(/^public\//,'dist/client/')); await access(file.replace(/^public\//,'dist/client/')+'.json'); }
for (const file of ['project-cybertruck-hd.mp4','project-cdrc-hd.mp4','project-cdrc-4k.mp4']) await access(`dist/client/videos/${file}`);
for(const document of pageHtml.values()) assert(!document.includes('AI workflow / explainer concept')&&!document.includes('Less busywork. More momentum.'), 'Withdrawn explainer must not remain on any route.');
assert(pageHtml.get('/services/animated-explainer-videos/').includes('/case-studies/animation-philips/'));
assert(!html.includes('class="reel-tabs"')&&!html.includes('id="possibilities"'), 'Withdrawn homepage capability carousel must be absent.');
assert.deepEqual([...html.matchAll(/class="study-card[^"]*"[^>]*data-project="([^"]+)"/g)].map(match=>match[1]), ['CDRC','Zoox','Boddle','Philips'], 'Homepage must feature exactly the four selected client projects in order.');
const ancestors=[];
for(const match of html.matchAll(/<\/?([a-z][a-z0-9-]*)\b[^>]*>/g)) {
 const tag=match[1], markup=match[0];
 if(markup.startsWith('</')) { const index=ancestors.findLastIndex(node=>node.tag===tag); if(index>=0)ancestors.splice(index); continue; }
 if(markup.includes('class="service-copy-collection"')) assert(ancestors.some(node=>node.markup.includes('class="service-scroll-sticky"')), 'Service sub-services and actions must be inside the sticky sequence.');
 if(!['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'].includes(tag)&&!markup.endsWith('/>'))ancestors.push({tag,markup});
}
const studioPage=pageHtml.get('/about/');
assert(!studioPage.includes('studio-material')&&!studioPage.includes('mixkit.co')&&!studioPage.includes('Material in motion'), 'Removed Studio material video must be absent.');
for(const [route,document] of pageHtml) for(const card of document.matchAll(/<a[^>]*class="(?:study-card|portfolio-piece|case-index-row)[^"]*"[^>]*>[\s\S]*?<\/a>/g)) {
 assert(!/Client (?:project|animation)\s*\/\s*NasyrTech/.test(card[0]), `${route}: client attribution must not obscure project cards`);
}
for(const slug of ['fastestvpn','zoox','boddle','cobra-kai','whatsapp-workflow','email-outreach','animation-cashopera','animation-petlea','animation-philips','animation-quality-homes','animation-mediaone','animation-straightsource']) {
 const page=pageHtml.get(`/case-studies/${slug}/`);
 assert(page,`Missing required case ${slug}`);
 assert(!/<iframe\b/.test(page),`${slug}: third-party content must load only after activation`);
 assert(!/<video\b[^>]*src=/.test(page),`${slug}: new media must not preload before activation`);
 if(slug.startsWith('animation-')) assert(page.includes('Watch the film')&&page.includes('Play the film'),`${slug}: client film playback must be available inside the case study`);
}
for(const name of ['cybertruck','cdrc','fastestvpn','zoox']) {
 const slug=name==='cybertruck'?'tesla-cybertruck':name;
 const page=pageHtml.get(`/case-studies/${slug}/`);
 assert(page.includes('Watch the walkthrough')&&page.includes('Full homepage')&&page.includes('Live website'),`${slug}: all three accepted media views`);
 await access(`dist/client/videos/${name}-homepage-walkthrough.mp4`);
 await access(`dist/client/images/projects/${name}-full-homepage.webp`);
 const capture=JSON.parse(await readFile(`assets/project-captures/${name}/capture.json`,'utf8'));
 assert(capture.frames.length>80,`${slug}: genuine source scroll sequence retained`);
}
for(const slug of ['whatsapp-workflow','email-outreach']) {
 const page=pageHtml.get(`/case-studies/${slug}/`);
 assert(page.includes('Synthetic')||page.includes('synthetic'),`${slug}: sample data disclosure`);
 assert(page.includes('concept')&&page.includes('Replay'),`${slug}: interactive original concept`);
 assert(!page.includes('class="section local-film"')&&!page.includes('Play the film'),`${slug}: closing film section must be removed`);
 assert(/<link rel="stylesheet" href="\/assets\/InnerPages-/.test(page),`${slug}: media layout must be styled before hydration`);
}
for(const file of ['videos/whatsapp-workflow-hd.mp4','videos/whatsapp-workflow-4k.mp4','videos/email-outreach-hd.mp4','images/projects/whatsapp-film-poster.webp','images/projects/email-outreach-film-poster.webp']) await access(`dist/client/${file}`);
for(const [route,document] of pageHtml) {
 for(const match of document.matchAll(/<(?:img|video)\b[^>]*(?:src|poster)="(\/[^"?]+)"/g)) await access(`dist/client${match[1]}`).catch(()=>assert.fail(`${route}: missing media ${match[1]}`));
}
console.log('Catalog verified: 81 linked offerings, 85 specific service pages, 24 case studies, priced packages, four captured walkthroughs, six embedded client films and seven service slides. Removed attribution, external watch links and portfolio closing reel do not ship.');
const inboxDocument=await readFile('server/inbox-html.ts','utf8');
assert(/<meta name="robots" content="noindex, nofollow">/.test(inboxDocument),'The private inbox must request exclusion from search.');
await assert.rejects(access('dist/client/assistant-inbox/index.html'),{code:'ENOENT'},'The inbox shell must be served by the Worker so its security headers apply.');
assert(!sitemap.includes('/assistant-inbox/'),'The private inbox must not appear in the public sitemap.');
await access('dist/client/assistant-inbox/inbox.js');
await access('dist/client/assistant-inbox/inbox.css');
console.log('Private inbox excluded from the sitemap and marked noindex.');

// SEO identity and hierarchy regression coverage, November 2026.
for (const [path, document] of pageHtml) {
  const schemas = [...document.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const org = schemas.find(item => item['@type'] === 'Organization');
  assert.equal(org.email, 'contact@nasyrtech.com', `${path}: contact identity`);
  assert.equal(org.contactPoint.url, `${base}/contact/`);
  if (path === '/') {
    assert(schemas.some(item => item['@type'] === 'WebSite' && item['@id'] === `${base}/#website`));
  } else {
    const crumbs = schemas.find(item => item['@type'] === 'BreadcrumbList');
    assert(crumbs && crumbs.itemListElement.length >= 2, `${path}: route hierarchy`);
    crumbs.itemListElement.forEach((crumb, index) => {
      assert.equal(crumb.position, index + 1);
      assert(pageHtml.has(new URL(crumb.item).pathname), `${path}: existing breadcrumb route`);
    });
    assert.equal(crumbs.itemListElement.at(-1).item, base + path);
  }
}
const placeNodes = studioPage => [...studioPage.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
const locationPage = pageHtml.get('/locations/');
const contactPage = pageHtml.get('/contact/');
const addresses = placeNodes(locationPage).find(item => item['@type'] === 'CollectionPage').mainEntity.itemListElement.map(entry => entry.item);
assert.deepEqual(addresses.map(place => place.address.addressLocality), ['Toronto','Sheridan','Brooklyn','Dubai']);
const streetChecks = ['1235 Bay St.', '30 N Gould St Ste R', '195 Cadman Plz W, 12th Floor', '99 Street 1, Office 512'];
for (const [index,place] of addresses.entries()) {
  const fragment = new URL(place.url).hash.slice(1);
  assert(locationPage.includes(`id="${fragment}"`));
  assert(place.address.streetAddress.includes(streetChecks[index]));
  const map = new URL(place.hasMap);
  assert.equal(map.hostname, 'www.google.com');
  assert(map.searchParams.get('query').includes(place.address.streetAddress));
  for (const document of [contactPage, locationPage]) {
    const visible = document.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
    assert(visible.includes(streetChecks[index]));
    assert(visible.includes(place.hasMap.replaceAll('&','&amp;')));
  }
}
for (const [path, document] of pageHtml) {
  const org = placeNodes(document).find(item => item['@type'] === 'Organization');
  assert.equal(org.telephone, '+13073379229', path);
  assert.equal(org.contactPoint.telephone, org.telephone, path);
  assert.deepEqual(org.address, addresses.map(place => place.address), path);
  assert(document.includes('href="tel:+13073379229"'), path);
  if (['offering','specialty','service'].includes(routes.find(route => route.path === path).kind)) {
    const service = placeNodes(document).find(item => item.mainEntity?.['@type'] === 'Service').mainEntity;
    for (const market of ['Canada','United States','United Arab Emirates']) assert(service.areaServed.some(item => item.name === market), path);
  }
}
await access('dist/client/images/locations-atlas.svg');
await access('dist/client/images/nasyrtech-locations.png');
assert.equal(sitemap.split('<loc>'+base+'/locations/</loc>').length, 2);
assert(locationPage.includes('property="og:image" content="'+base+'/images/nasyrtech-locations.png"'));
console.log('Locations verified across the directory, Contact, all public footers, service markets, sitemap and structured addresses.');
const robots = await readFile('dist/client/robots.txt', 'utf8');
assert(robots.includes(`Sitemap: ${base}/sitemap.xml`));
assert(robots.includes('Disallow: /api/') && robots.includes('Disallow: /assistant-inbox'));
console.log('SEO identity, website entity, breadcrumb hierarchy and crawl directives verified.');

// Buyer-focused answers must be visible and match FAQ JSON-LD on the real route.
const buyerRoutes=['website-design','landing-page-design','shopify-development','workflow-automation','custom-ai-solutions','ai-chatbots','ai-voice-agents','whatsapp-automation'];
for(const slug of buyerRoutes){
  const document=pageHtml.get(`/services/${slug}/`);
  assert(document,`${slug}: buyer route exists`);
  const schemas=[...document.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1]));
  const questions=schemas.filter(item=>item['@type']==='FAQPage').flatMap(item=>item.mainEntity);
  assert(questions.length>=6,`${slug}: specific buyer questions rendered`);
  for(const question of questions){
    const escaped=question.acceptedAnswer.text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#x27;');
    assert(document.includes(escaped),`${slug}: structured answer also visible`);
  }
  assert(document.includes(`offering=${slug}`),`${slug}: enquiry preserves the selected offering`);
}
console.log('Eight high-intent buyer pages verified: visible answers, matching FAQ schema and offering-preserving enquiry links.');
