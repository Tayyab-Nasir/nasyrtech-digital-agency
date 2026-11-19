import { ArrowUpRight } from '@phosphor-icons/react';
import { services } from './content';
import { marketBriefs } from './market-briefs';
import { marketPath, markets } from './market-index';
import { AnimatedWords } from './MotionExperience';
import { offerings } from './service-offerings';

const offerFamilies = new Map(offerings.map(item => [item.slug, services[item.parent].id]));
const examples = markets.flatMap(market =>
  Object.entries(marketBriefs[market.slug].services).map(([section, service]) => ({
    market, section, offering: service.slug, family: offerFamilies.get(service.slug),
  })),
);

export function ServiceMarketExamples({ family, offering }: { family: string; offering?: string }) {
  const matches = examples.filter(example => offering ? example.offering === offering : example.family === family);
  if (!matches.length) return null;

  const countries = new Set<string>();
  const cities = new Set<string>();
  const featured = [];
  // Show distinct markets first. Reuse a country only when there are fewer than three.
  for (const example of [...matches.filter(({ market }) => {
    if (countries.has(market.country)) return false;
    countries.add(market.country);
    return true;
  }), ...matches]) {
    if (cities.has(example.market.slug)) continue;
    cities.add(example.market.slug);
    featured.push(example);
    if (featured.length === 3) break;
  }

  return <section className="section service-market-examples" aria-labelledby="service-market-heading">
    <div className="section-intro">
      <h2 id="service-market-heading"><AnimatedWords text="Project briefs by city"/></h2>
      <a className="text-link" href="/service-areas/#markets">All city guides <ArrowUpRight size={18} aria-hidden="true"/></a>
    </div>
    <ul>{featured.map(({ market, section }) => <li key={market.slug}>
      <a href={marketPath(market.slug) + '#' + section}><span>{market.city}</span>
        <strong>{market.focus}</strong><ArrowUpRight size={22} aria-hidden="true"/></a>
    </li>)}</ul>
  </section>;
}
