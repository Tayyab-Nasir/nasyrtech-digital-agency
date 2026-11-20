import assert from 'node:assert/strict';
import { test } from 'node:test';
import { requestedMarket } from '../../src/market-index.ts';
import { projectLinkFor } from '../../src/project-market-links.ts';
import { offerings, offeringContact, offeringPath, pricingPath } from '../../src/service-offerings.ts';
import { services } from '../../src/content.ts';
import { plansFor } from '../../src/pricing-data.ts';

test('a project market follows a named service, pricing selection and exact package through standard links', () => {
  const market = requestedMarket(new URLSearchParams('market=toronto'));
  const item = offerings.find(offer => offer.slug === 'animated-explainer-videos');
  const family = services[item.parent].id;
  const complete = plansFor(item).find(plan => plan.name === 'Complete');
  assert.equal(projectLinkFor(offeringPath(item), market), '/services/animated-explainer-videos/?market=toronto');
  assert.equal(projectLinkFor(pricingPath(family, item.slug), market),
    '/pricing/?category=animation-video&service=animated-explainer-videos&market=toronto#packages');
  assert.equal(projectLinkFor(offeringContact(item, complete.name), market),
    '/contact/?service=animation-video&offering=animated-explainer-videos&package=Complete&market=toronto#project-brief');
});

test('city context is opt-in, independent of untrusted query values and limited to project destinations', () => {
  const singapore = requestedMarket(new URLSearchParams('market=singapore'));
  for (const path of ['/service-areas/toronto/#animation', '/locations/#brooklyn', '/contact/#faq', '/privacy/', '/case-studies/', '#services', 'https://www.example.test/']) {
    assert.equal(projectLinkFor(path, singapore), path);
  }
  for (const source of ['', 'market=outside', 'service=toronto', 'market=https%3A%2F%2Fexample.test']) {
    assert.equal(projectLinkFor('/pricing/#packages', requestedMarket(new URLSearchParams(source))), '/pricing/#packages');
  }
  assert.equal(projectLinkFor('/contact/?market=toronto#project-brief', singapore), '/contact/?market=singapore#project-brief');
});
