import { MapPin, Phone, EnvelopeSimple } from '@phosphor-icons/react';
import { cityNames, mapUrl, studioContact, studioLocations } from '../shared/studio-locations';
import type { StudioLocation } from '../shared/studio-locations';
import { services } from './content';
import { servicePath, torontoAnimationPath } from './routes';
import './locations.css';

function PostalAddress({location}: {location: StudioLocation}) {
  return <address>{[...location.street, location.localityLine, location.country].map(line => <span key={line}>{line}</span>)}</address>;
}

function MapLink({location}: {location: StudioLocation}) {
  return <a className="location-map-link" href={mapUrl(location)} aria-label={`Open ${location.city} address in Google Maps`}><MapPin size={18} aria-hidden="true"/>Open in Maps</a>;
}

export function ContactLocations() {
  return <section className="section contact-locations" aria-labelledby="contact-locations-title">
    <div className="contact-locations-heading"><h2 id="contact-locations-title">Our locations<span>.</span></h2><a className="location-inline" href="/locations/">Explore the studio map</a></div>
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

export default function LocationsPage() {
  return <>
    <section className="section locations-intro">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span aria-current="page">Locations</span></nav>
      <div className="locations-hero-grid"><div className="locations-heading">
        <h1>Studio <br/><em>locations.</em></h1>
        <p>Find NasyrTech in {cityNames}. For a new brief or a project already underway, reach our team directly.</p>
        <div className="location-contact-lines">
          <a href={`tel:${studioContact.telephone}`}><Phone size={20} aria-hidden="true"/>{studioContact.phone}</a>
          <a href={`mailto:${studioContact.email}`}><EnvelopeSimple size={20} aria-hidden="true"/>{studioContact.email}</a>
        </div>
      </div><StudioAtlas/></div>
    </section>
    <section className="section locations-directory" aria-labelledby="locations-addresses-heading">
      <h2 id="locations-addresses-heading">Addresses</h2>
      <div className="locations-address-grid">{studioLocations.map(location => <article className="location-address-card" id={location.id} key={location.id} tabIndex={-1}>
        <p className="location-region">{location.region===location.city?location.country:`${location.region} / ${location.country}`}</p>
        <h3>{location.city}</h3><PostalAddress location={location}/><MapLink location={location}/>
      </article>)}</div>
    </section>
    <section className="section locations-services" aria-labelledby="locations-services-heading"><div>
      <h2 id="locations-services-heading">Working with<br/>NasyrTech<span>.</span></h2>
      <p>Our team works remotely with clients across Canada, the United States, the UK, Australia and the Gulf. Choose a service to see what’s included, or <a href="/contact/#project-brief">send a brief</a> with your goals and preferred time zone.</p>
    </div><div className="locations-catalog">
      <h3>Which services can I request from my city?</h3>
      <p>The same service catalog is available across our locations. It covers everything from logo design and Shopify stores to SEO, paid advertising and AI workflow automation.</p>
      <ul>{services.map(service => <li key={service.id}><a href={servicePath(service.id)}>{service.title}</a></li>)}</ul>
      <p>Planning a video for a Toronto audience? Explore <a href={torontoAnimationPath}>explainer video production for Toronto businesses</a>.</p>
      <a className="location-inline" href="/pricing/">Compare service packages in USD</a>
    </div></section>
  </>;
}
