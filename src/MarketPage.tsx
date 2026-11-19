import { Browser, FlowArrow, Megaphone, FilmSlate } from '@phosphor-icons/react';
import { studioLocations } from '../shared/studio-locations';
import { projects, services } from './content';
import { MarketHeroImage } from './ServiceAreasPage';
import { marketBriefs, type MarketBrief } from './market-briefs';
import { type Market, withProjectMarket } from './market-index';
import { marketPhotos } from './market-photos';
import { plansFor, priceSummary } from './pricing-data';
import { offeringContact, offeringPath, offerings, pricingPath } from './service-offerings';

const capabilities = [
  { key: 'website', title: 'Website design & development', Icon: Browser },
  { key: 'automation', title: 'Workflow automation', Icon: FlowArrow },
  { key: 'marketing', title: 'Digital marketing', Icon: Megaphone },
  { key: 'animation', title: 'Animation & video', Icon: FilmSlate },
] as const;

function ServiceChoice({ market, brief, capability }: {
  market: Market; brief: MarketBrief; capability: (typeof capabilities)[number];
}) {
  const { key, title, Icon } = capability;
  const useCase = brief.services[key];
  const item = offerings.find(offering => offering.slug === useCase.slug)!;
  const focusedPlan = plansFor(item)[0];
  return <article className="market-service" id={key} aria-labelledby={key + '-heading'}>
    <Icon size={30} weight="regular" aria-hidden="true"/>
    <h3 id={key + '-heading'}>{title}</h3>
    <p>{useCase.text}</p>
    <a className="market-offering-link" href={offeringPath(item)}>{item.title}</a>
    <div className="market-service-actions">
      <a href={withProjectMarket(pricingPath(services[item.parent].id, item.slug), market)}
        aria-label={'From ' + priceSummary(focusedPlan) + '. Compare ' + item.title + ' packages'}>
        From {priceSummary(focusedPlan)}
      </a>
      <a href={withProjectMarket(offeringContact(item), market)} aria-label={'Brief this service for ' + market.city + ' (' + item.title + ')'}>Brief this service</a>
    </div>
  </article>;
}

export function MarketPage({ market }: { market: Market }) {
  const brief = marketBriefs[market.slug];
  const photo = marketPhotos[market.slug];
  const project = projects.find(entry => entry.slug === market.caseSlug)!;
  const studio = studioLocations.find(location => location.id === (market.slug === 'new-york' ? 'brooklyn' : market.slug));
  const enquiry = withProjectMarket('/contact/#project-brief', market);

  return <div className="service-area-page">
    <section className="section market-intro city-intro">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a><span>/</span><a href="/service-areas/">Service areas</a><span>/</span><span aria-current="page">{market.city}</span>
      </nav>
      <div className="market-hero"><div className="market-heading">
        <h1>Digital services <strong>in {market.city}.</strong></h1>
        <p>{market.description}</p>
        <div className="market-actions"><a className="market-button" href={enquiry}>Start a project</a>
          <a className="location-inline" href="#services">Explore services</a></div>
      </div><figure className="market-figure">
        <MarketHeroImage slug={market.slug} alt={photo.alt}/>
        <figcaption>Cropped photo by <a href={photo.source}>{photo.author}</a> (<a href={photo.licenseUrl}>{photo.license}</a>)</figcaption>
      </figure></div>
    </section>
    <section className="section market-example" aria-labelledby="example-title">
      <div className="market-example-copy">
        <p className="market-label">Example project brief</p>
        <h2 id="example-title">{brief.headline}</h2>
        <p>{brief.context}</p><p>{brief.scenario}</p>
        <a className="market-source" href={brief.source.url}>{brief.source.label}</a>
      </div>
      <figure className="market-work">
        <a href={'/case-studies/' + market.caseSlug + '/'}><img src={project.image} alt={project.alt} loading="lazy" width="720" height="405"/>
          <span>{project.name}<small>{project.status === 'concept' ? 'Studio concept' : 'Portfolio project'} / {project.type}</small></span>
        </a>
      </figure>
    </section>
    <section className="section market-services" id="services" aria-labelledby="market-services-heading">
      <h2 id="market-services-heading">Services in {market.city}</h2>
      <p className="market-section-copy">Commission a single service or combine them in one brief. Each starting price links to the full package scope.</p>
      <div className="market-service-grid">{capabilities.map(capability =>
        <ServiceChoice key={capability.key} capability={capability} market={market} brief={brief}/>)}</div>
    </section>
    <section className="section market-planning" aria-labelledby="planning-title">
      <div><h2 id="planning-title">Before you brief us</h2><h3>{brief.question}</h3><p>{brief.answer}</p></div>
      <div className="market-checklist"><h3>What to send</h3><ul>{brief.checklist.map(item => <li key={item}>{item}</li>)}</ul>
        <a className="market-button" href={enquiry}>Start a project</a></div>
    </section>
    <section className="section market-delivery" aria-label="Working with the studio">
      {studio ? <div><h2>Our {studio.city} studio</h2><a className="location-inline" href={'/locations/#' + studio.id}>View the studio address and directions</a></div>
        : <div><h2>Working with us from {market.city}</h2><p>We work with {market.city} teams remotely. Include your preferred time zone and who will review the work in your project enquiry.</p></div>}
      <a className="location-inline" href="/service-areas/#markets">Browse all service areas</a>
    </section>
  </div>;
}
