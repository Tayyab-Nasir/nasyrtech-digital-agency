import { useRef, useState } from 'react';
import { MagnifyingGlass } from '@phosphor-icons/react';
import { marketCountries, marketPath, markets } from './market-index';
import './service-areas.css';

export function MarketHeroImage({ slug, alt }: { slug: string; alt: string }) {
  const base = '/images/markets/' + slug;
  return <img
    className="market-hero-photo"
    src={base + '-1280.webp'}
    srcSet={[640, 800, 1280].map(width => `${base}-${width}.webp ${width}w`).join(', ')}
    sizes="(max-width: 760px) 92vw, 54vw"
    width={1280} height={800} fetchPriority="high" alt={alt}
  />;
}

const cityAliases: Record<string, string> = {
  'new-york': 'Brooklyn NYC',
  'los-angeles': 'LA',
  'san-francisco': 'SF Bay Area',
  'washington-dc': 'Washington DC',
  toronto: 'GTA Greater Toronto Area',
};

const countryAliases: Partial<Record<(typeof marketCountries)[number], string>> = {
  'United States': 'US USA America',
  'United Kingdom': 'UK Great Britain',
  'United Arab Emirates': 'UAE',
};

const searchText = (text: string) => text.toLowerCase().replaceAll('.', '').replace(/[^a-z0-9]+/g, ' ').trim();
const countryAnchor = (country: string) => 'markets-' + country.toLowerCase().replaceAll(' ', '-');

function CityDirectory() {
  const [query, setQuery] = useState('');
  const searchInput = useRef<HTMLInputElement>(null);
  const terms = searchText(query).split(' ').filter(Boolean);
  const matches = markets.filter(market => {
    const text = searchText([
      market.city, market.region, market.country, market.focus, market.description,
      cityAliases[market.slug], countryAliases[market.country],
    ].join(' '));
    return terms.every(term => /^(us|usa|uk|uae|la|sf|dc|nyc|gta)$/.test(term)
      ? text.split(' ').includes(term)
      : text.includes(term));
  });
  const groups = marketCountries.map(country => ({
    country,
    cities: matches.filter(market => market.country === country),
  })).filter(group => group.cities.length > 0);

  return <section id="markets" className="section city-directory" aria-labelledby="city-directory-heading">
    <div className="directory-sidebar">
      <h2 id="city-directory-heading">Find your city<span>.</span></h2>
      <div className="directory-filter" role="search" aria-label="Filter service areas">
        <label htmlFor="market-search">Search the directory</label>
        <div>
          <MagnifyingGlass size={20} aria-hidden="true"/>
          <input id="market-search" type="search" ref={searchInput} placeholder="City, region or industry"
            value={query} onChange={event => setQuery(event.target.value)}/>
        </div>
      </div>
      <noscript><style>{'.service-area-page .directory-filter { display: none; }'}</style></noscript>
      {groups.length > 0 && <nav aria-label="Markets by country" className="directory-country-nav">
        {groups.map(({ country }) => <a href={'#' + countryAnchor(country)} key={country}>{country}</a>)}
      </nav>}
      <p className="directory-count" role="status">
        {terms.length ? `${matches.length} matching ${matches.length === 1 ? 'city' : 'cities'}` : `${markets.length} cities across ${marketCountries.length} countries`}
      </p>
    </div>
    <div className="directory-groups">
      {groups.map(({ country, cities }) => <section className="directory-country" key={country} aria-labelledby={countryAnchor(country)}>
        <h3 id={countryAnchor(country)}>{country}</h3>
        <ul>{cities.map(market => <li key={market.slug}>
          <a href={marketPath(market.slug)}><strong>{market.city}</strong><span>{market.focus}</span></a>
        </li>)}</ul>
      </section>)}
      {!matches.length && <div className="directory-empty">
        <h3>No matching cities</h3>
        <p>Try a different place or industry, or <a href="/contact/#project-brief">ask about a project in your city</a>.</p>
        <button type="button" onClick={() => { setQuery(''); searchInput.current?.focus(); }}>Show all cities</button>
      </div>}
    </div>
  </section>;
}

export default function ServiceAreasPage() {
  return <div className="service-area-page">
    <section className="section market-intro">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a><span>/</span><span aria-current="page">Service areas</span>
      </nav>
      <div className="market-hero">
        <div className="market-heading">
          <h1>Services <strong>by city.</strong></h1>
          <p>Find a project example for your city. Work with NasyrTech remotely on website design, automation, digital marketing or animation.</p>
          <div className="market-actions">
            <a className="market-button" href="#markets">Find your city</a>
            <a className="location-inline" href="/locations/">Studio locations</a>
          </div>
        </div>
        <MarketHeroImage slug="atlas" alt="Cobalt and ivory globe resting on a folded atlas"/>
      </div>
    </section>
    <CityDirectory/>
  </div>;
}
