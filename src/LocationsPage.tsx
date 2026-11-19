import { useState } from 'react';
import { MagnifyingGlass, MapPin, Phone, EnvelopeSimple } from '@phosphor-icons/react';
import { mapUrl, studioContact, studioLocations } from '../shared/studio-locations';
import type { StudioLocation } from '../shared/studio-locations';
import { services } from './content';
import { servicePath } from './routes';
import { marketCountries, marketForStudio, marketPath, markets } from './market-index';
import './locations.css';

export function PostalAddress({location}: {location: StudioLocation}) {
  return <address>{[...location.street, location.localityLine, location.country].map(line => <span key={line}>{line}</span>)}</address>;
}

export function MapLink({location}: {location: StudioLocation}) {
  return <a className="location-map-link" href={mapUrl(location)} aria-label={`Open in Maps: ${location.city} studio address`}><MapPin size={18} aria-hidden="true"/>Open in Maps</a>;
}

export function MarketHeroImage({ slug, alt }: { slug: string; alt: string }) {
  const base = '/images/markets/' + slug;
  return <img className="market-hero-photo" src={base + '-1280.webp'}
    srcSet={[640, 800, 1280].map(width => `${base}-${width}.webp ${width}w`).join(', ')}
    sizes="(max-width: 760px) 92vw, 54vw" width="1280" height="800" fetchPriority="high" alt={alt}/>;
}

export function ContactLocations() {
  return <section className="section contact-locations" aria-labelledby="contact-locations-title">
    <div className="contact-locations-heading"><h2 id="contact-locations-title">Our locations<span>.</span></h2><a className="location-inline" href="/locations/">Browse services by city</a></div>
    <div className="contact-locations-grid">{studioLocations.map(location => <article key={location.id}>
      <h3><a href={`/locations/#${location.id}`}>{location.city}</a></h3>
      <PostalAddress location={location}/><MapLink location={location}/>
    </article>)}</div>
  </section>;
}

// Coordinates use city centres on the equirectangular atlas. The full street
// addresses, including suites, are used separately for directions.
const callouts = {
  toronto: {x:236, y:107, endX:250, endY:65, left:false},
  sheridan: {x:146.5, y:102, endX:130, endY:146, left:true},
  brooklyn: {x:254, y:119, endX:274, endY:169, left:false},
  dubai: {x:674, y:182, endX:659, endY:137, left:true},
} as const;

function StudioAtlas() {
  return <figure className="studio-atlas">
    <svg viewBox="0 0 800 340" role="group" aria-label="Map of NasyrTech locations. Select a city for its address.">
      <image href="/images/locations-atlas.svg" width="800" height="340" aria-hidden="true" pointerEvents="none"/>
      {studioLocations.map(location => {
        const {x,y,endX,endY,left} = callouts[location.id];
        return <a key={location.id} href={`#${location.id}`} aria-label={`See the ${location.city} address`} className="atlas-city">
          <path className="atlas-line" d={`M${x} ${y} L${endX} ${endY} h${left?-8:8}`}/>
          <circle className="atlas-halo" cx={x} cy={y} r="8"/><circle className="atlas-point" cx={x} cy={y} r="3.3"/>
          <text x={endX+(left?-14:14)} y={endY+6} textAnchor={left?'end':'start'}>{location.city}</text>
        </a>;
      })}
    </svg>
    <figcaption><span>Studio map</span><span>North America &amp; the Middle East</span></figcaption>
    <nav className="atlas-city-index" aria-label="Jump to an address">{studioLocations.map(location => <a key={location.id} href={`#${location.id}`}>{location.city}</a>)}</nav>
  </figure>;
}

const countryAnchor = (country: string) => 'markets-' + country.toLowerCase().replaceAll(' ', '-');
const cityAliases: Record<string, string> = {
  'new-york': 'Brooklyn NYC', 'los-angeles': 'LA', 'san-francisco': 'SF Bay Area',
  'washington-dc': 'Washington DC District of Columbia', toronto: 'GTA Greater Toronto Area',
};
const countryAliases: Partial<Record<(typeof marketCountries)[number], string>> = {
  'United States': 'USA US', 'United Arab Emirates': 'UAE', 'United Kingdom': 'UK Great Britain',
};

function CityDirectory() {
  const [query, setQuery] = useState('');
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = markets.filter(market => {
    const searchable = [market.city, market.region, market.country, market.focus, cityAliases[market.slug], countryAliases[market.country]].join(' ').toLowerCase();
    return terms.every(term => /^(us|usa|uk|uae|la|sf|dc|nyc|gta)$/.test(term)
      ? searchable.split(/\W+/).includes(term)
      : searchable.includes(term));
  });
  const countries = marketCountries.filter(country => matches.some(market => market.country === country));

  return <section id="markets" className="section city-directory" aria-labelledby="city-directory-heading">
    <div className="directory-sidebar">
      <h2 id="city-directory-heading">Find your city<span>.</span></h2>
      <div className="directory-filter" role="search" aria-label="Filter service markets">
        <label htmlFor="market-search">Search the directory</label>
        <div><MagnifyingGlass size={20} aria-hidden="true"/>
          <input id="market-search" type="search" placeholder="City, region or industry" value={query} onChange={event => setQuery(event.target.value)}/>
        </div>
      </div>
      <noscript><style>{'.directory-filter { display: none; }'}</style></noscript>
      <nav aria-label="Markets by country" className="directory-country-nav">
        {countries.map(country => <a href={'#' + countryAnchor(country)} key={country}>{country}</a>)}
      </nav>
      <p role="status" className="directory-count">{terms.length ? `${matches.length} matching ${matches.length === 1 ? 'city' : 'cities'}` : `${markets.length} cities across ${marketCountries.length} countries`}</p>
    </div>
    <div className="directory-groups">
      {countries.map(country => <section className="directory-country" key={country} aria-labelledby={countryAnchor(country)}>
        <h3 id={countryAnchor(country)}>{country}</h3>
        <ul>{matches.filter(market => market.country === country).map(market => <li key={market.slug}>
          <a href={marketPath(market.slug)}><strong>{market.city}</strong><span>{market.focus}</span></a>
        </li>)}</ul>
      </section>)}
      {!matches.length && <div className="directory-empty"><h3>No matching cities</h3>
        <p>Try a city or country name, or explore the full directory.</p>
        <button type="button" className="location-inline" onClick={() => { setQuery(''); document.getElementById('market-search')?.focus(); }}>Show all cities</button>
      </div>}
    </div>
  </section>;
}

export default function LocationsPage() {
  return <>
    <section className="section market-intro">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span aria-current="page">Locations</span></nav>
      <div className="market-hero"><div className="market-heading">
        <h1>Services <strong>by city.</strong></h1>
        <p>Explore website design, automation, digital marketing and animation for businesses in your market.</p>
        <div className="market-actions"><a className="market-button" href="#markets">Find your city</a>
          <a className="location-inline" href="#addresses">Studio addresses</a></div>
      </div><MarketHeroImage slug="atlas" alt="Cobalt and ivory globe resting on a folded atlas"/></div>
    </section>
    <CityDirectory/>
    <section id="addresses" className="section locations-directory" aria-labelledby="locations-addresses-heading">
      <div className="studio-address-intro"><div><h2 id="locations-addresses-heading">Studio addresses<span>.</span></h2>
        <p>Contact the studio about a new brief or a project already underway.</p>
        <div className="location-contact-lines"><a href={`tel:${studioContact.telephone}`}><Phone size={20} aria-hidden="true"/>{studioContact.phone}</a>
          <a href={`mailto:${studioContact.email}`}><EnvelopeSimple size={20} aria-hidden="true"/>{studioContact.email}</a></div>
      </div><StudioAtlas/></div>
      <div className="locations-address-grid">{studioLocations.map(location => <article className="location-address-card" id={location.id} key={location.id} tabIndex={-1}>
        <p className="location-region">{location.region===location.city?location.country:`${location.region} / ${location.country}`}</p>
        <h3><a href={marketPath(marketForStudio(location.id)!.slug)}>{location.city}</a></h3><PostalAddress location={location}/><MapLink location={location}/>
      </article>)}</div>
    </section>
    <section className="section locations-services" aria-labelledby="locations-services-heading"><div>
      <h2 id="locations-services-heading">Working with<br/>NasyrTech<span>.</span></h2>
      <p>Our team works remotely with clients across Canada, the United States, the UK, Australia and the Gulf. Choose a service to see what’s included, or <a href="/contact/#project-brief">send a brief</a> with your goals and preferred time zone.</p>
    </div><div className="locations-catalog">
      <h3>Which services can I request from my city?</h3>
      <p>The same service catalog is available across our locations. It covers everything from logo design and Shopify stores to SEO, paid advertising and AI workflow automation.</p>
      <ul>{services.map(service => <li key={service.id}><a href={servicePath(service.id)}>{service.title}</a></li>)}</ul>
      <a className="location-inline" href="/pricing/">Compare service packages in USD</a>
    </div></section>
  </>;
}
