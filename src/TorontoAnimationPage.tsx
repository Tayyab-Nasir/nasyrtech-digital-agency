import { projects } from './content';
import { projectPath } from './routes';
import { offerings, offeringContact, pricingPath } from './service-offerings';
import { ProjectImage } from './ShowcaseExperience';
import './toronto-animation.css';

const offering = offerings.find(item => item.slug === 'animated-explainer-videos')!;
const brief = offeringContact(offering);
const packages = pricingPath('animation-video', offering.slug);
const examples = [
  { slug: 'animation-cashopera', type: '2D animation' },
  { slug: 'animation-quality-homes', type: '3D animation' },
].map(example => {
  const index = projects.findIndex(project => project.slug === example.slug);
  return { ...example, index, name: projects[index].name };
});

export default function TorontoAnimationPage() {
  return <div className="toronto-animation">
    <section className="section specialty-hero">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="/services/">Services</a><span>/</span><a href="/services/animated-explainer-videos/">Explainer videos</a><span>/</span><span aria-current="page">Toronto</span>
      </nav>
      <h1>Explainer videos for Toronto businesses</h1>
      <div className="service-hero-grid">
        <p className="inner-lede">NasyrTech produces 2D and 3D explainer videos remotely for Toronto teams. From script and storyboard to animation, we help buyers understand what you sell and why it matters.</p>
        <a href={brief} className="pill-button dark">Get a project estimate</a>
      </div>
    </section>
    <section className="section toronto-block">
      <h2>What should the video show?</h2>
      <ul className="toronto-formats">
        <li><h3>A workflow in action</h3><p>For software buyers, show one task from start to finish. Focus on what changes for the user rather than narrating every button.</p></li>
        <li><h3>A product detail buyers can’t see</h3><p>For physical products, use 3D to show how parts fit or move. Share CAD files, dimensions or reference photos so the visuals reflect the actual product.</p></li>
        <li><h3>A service that’s hard to explain</h3><p>Use 2D animation to show the problem, how your service works and the next step. A single clear example usually says more than a full feature list.</p></li>
      </ul>
    </section>
    <section className="section toronto-block">
      <h2>Selected animation work</h2>
      <p>Compare two different ways to show a product. These are examples from our portfolio, not claims about where the projects were produced.</p>
      <div className="toronto-examples">{examples.map(example =>
        <a key={example.slug} href={projectPath(example.index)}>
          <ProjectImage index={example.index} wide/>
          <h3>{example.name}</h3><p>{example.type} · View project</p>
        </a>)}
      </div>
    </section>
    <section className="section toronto-block toronto-answers">
      <h2>Before you request an estimate</h2>
      <dl>
        <dt>How much does an explainer video cost?</dt>
        <dd>Compare our <a href={packages}>explainer video packages in USD</a>. For a Toronto project budget, ask what is included in the estimate and which currency applies. Runtime, visual style, asset preparation and alternate edits can change the scope.</dd>
        <dt>What determines the production timeline?</dt>
        <dd>Allow time for script, storyboard and animation reviews. A fixed launch date, new 3D assets or multiple reviewers affect the schedule. Share the deadline and name one feedback owner so we can plan review points before production starts.</dd>
        <dt>How do we review the video remotely?</dt>
        <dd>Send a product demo, screenshots or a reference deck with your brief. Plan to review the script and storyboard before animation, then give consolidated notes on the first cut. Let us know if Toronto business hours matter for review calls.</dd>
        <dt>Can we use the same video on our website and in ads?</dt>
        <dd>Tell us each placement up front. A website hero, vertical social ad and event display may need different cuts or captions. Confirm edit lengths, source files, and music or voice usage rights in the scope before production.</dd>
      </dl>
    </section>
    <section className="section page-invitation">
      <h2>Start with your brief.</h2>
      <p>Share the product, audience, where the video will run and your target launch date. You can also find our <a className="location-inline" href="/locations/#toronto">Toronto address and contact details</a>.</p>
      <a className="pill-button dark" href={brief}>Send your video brief</a>
    </section>
  </div>;
}
