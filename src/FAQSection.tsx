import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "@phosphor-icons/react";
import { AnimatedWords, useSiteMotion } from "./MotionExperience";
import { PhysicsLink } from "./PhysicsControl";
import { offerings } from './service-offerings';
import { plansFor, priceSummary } from './pricing-data';

export const faqs = [
  { question: "What services does NasyrTech offer?", answer: "NasyrTech is a creative digital agency offering branding and graphic design, custom websites and e-commerce, apps and digital products, digital marketing, animation and video, games, and custom AI automation. You can start with one service or plan a connected brand and digital experience." },
  { question: "Can you create a complete brand identity, beyond a logo?", answer: "Yes. Branding can include logo design, visual identity, typography, color palettes, packaging, print materials, and merchandise. The scope depends on where your brand needs to appear, so the identity feels consistent across physical and digital touchpoints." },
  { question: "Do you design and develop custom websites and apps?", answer: "Yes. Our website and app services cover interface design and development, including business websites, Shopify stores, SaaS platforms, and iOS and Android apps. We also support Walmart and eBay storefront and listing design within each platform’s available features. The platform, integrations, and features are selected around your audience and the requirements in your project brief." },
  { question: "Will my website be mobile-friendly and built with SEO in mind?", answer: "Responsive layouts, accessible navigation, fast-loading media, descriptive page titles, and a clear content structure are part of our approach to website design. Search optimization should also reflect your audience and services. Search rankings depend on many factors, so no specific position or traffic result is guaranteed." },
  { question: "How much does a branding or website project cost?", answer: `Logo design packages start at ${priceSummary(plansFor(offerings.find(item=>item.slug==='logo-design')!)[0])}, brand identity at ${priceSummary(plansFor(offerings.find(item=>item.slug==='brand-identity')!)[0])}, and custom website design and development at ${priceSummary(plansFor(offerings.find(item=>item.slug==='website-design')!)[0])}. Our Pricing page lists three packages for each service, with deliverable limits, review rounds and estimated timelines. Ongoing marketing is priced monthly; applicable taxes and third-party fees are separate.` },
  { question: "What does your design and development process look like?", answer: "Our process has four stages: Discover, Create, Build, and Evolve. We begin with your goals and audience, explore a creative direction, develop and test the experience, then identify improvements after launch. Deliverables, feedback rounds, and timing are agreed for each project." },
  { question: "Can you help with marketing, animation, and interactive experiences?", answer: "Yes. Our offer includes SEO, social media management, Google Ads, paid social campaigns, email marketing, cold outreach, go-to-market strategy and lead generation. Creative production covers 2D and whiteboard explainers, 3D product animation, SaaS videos, motion graphics, promotional videos, UGC ad creative, AI avatars and games. The right format depends on the story you want to tell and what you want your audience to do next." },
  { question: "What AI and automation services can you build for my business?", answer: "We offer custom AI solutions, chatbots, AI voice agents, workflow automation, WhatsApp bots, inventory automation and e-commerce automation. We start by identifying the task, systems and data involved, then define the integrations, human review points and testing needed for your use case." },
  { question: "How do I start a project with NasyrTech?", answer: "Use the project brief on our Contact page to describe your idea, select services, and add a budget range. For now, the form downloads a brief to your device; it does not send an inquiry. Direct contact and our social-profile links will be added when they are ready." },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  const enabled = useSiteMotion();
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };
  return <section className="section faq-section" id="faq" aria-labelledby="faq-heading">
    <span id="ideas" className="legacy-anchor" aria-hidden="true" />
    <script type="application/ld+json">{JSON.stringify(schema)}</script>
    <div className="faq-intro">
      <h2 id="faq-heading"><AnimatedWords text="Good questions."/><br/><span className="soft-word"><AnimatedWords text="Clear answers."/></span></h2>
      <p>About our creative agency, the work we do,<br className="desktop-break"/> and how your next project takes shape.</p>
      <PhysicsLink className="pill-button" href="/contact/">Plan your project <ArrowUpRight size={18}/></PhysicsLink>
    </div>
    <div className="faq-list">{faqs.map((item, index) => <article className={`faq-item ${open === index ? "is-open" : ""}`} key={item.question}>
      <h3><button id={`faq-question-${index}`} aria-expanded={open === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{item.question}</span><motion.span className="faq-toggle" animate={{ rotate: open === index ? 45 : 0 }} transition={{ duration: enabled ? .25 : 0 }}><Plus size={20}/></motion.span></button></h3>
      <div id={`faq-answer-${index}`} className="faq-answer" role="region" aria-labelledby={`faq-question-${index}`} inert={open !== index} aria-hidden={open !== index}><div><p>{item.answer}</p></div></div>
    </article>)}</div>
  </section>;
}
