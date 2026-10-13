import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Asterisk, Plus, Check, DownloadSimple } from "@phosphor-icons/react";
import { services } from "./content";
import { AnimatedWords } from "./MotionExperience";
import { PhysicsButton } from "./PhysicsControl";
import { offerings } from './service-offerings';
import { planNames, requestedPlan, priceSummary } from './pricing-data';
import type { Offering } from './service-offerings';

export default function ContactSection({ standalone = false, ready = true }: { standalone?: boolean; ready?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const [briefReady, setBriefReady] = useState(false);
  const [formError, setFormError] = useState("");
  const [packageRequest,setPackageRequest]=useState<{item:Offering;plan:ReturnType<typeof requestedPlan>}|null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  useEffect(() => {
    const query = new URLSearchParams(window.location.search), item = offerings.find(o => o.slug === query.get('offering'));
    if (item) { const name = query.get('package'); setPackageRequest({item,plan:planNames.some(plan=>plan===name)?requestedPlan(item,name):undefined}); }
    const selected = services.find(service => service.id === query.get('service'));
    setSelectedServices(selected ? [selected.title] : []);
  }, []);
  function downloadBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedServices.length) {
      setFormError(
        "Choose at least one service so your brief has a clear starting point.",
      );
      return;
    }
    const form = new FormData(event.currentTarget);
    const packageDetails=packageRequest&&selectedServices.includes(services[packageRequest.item.parent].title)?`\nSelected offering: ${packageRequest.item.title}${packageRequest.plan?`\nPackage: ${packageRequest.plan.name}\nListed price: ${priceSummary(packageRequest.plan)} (excluding applicable taxes)\nScope: ${packageRequest.plan.summary}\nDelivery: ${packageRequest.plan.delivery}\nReviews: ${packageRequest.plan.revisions}\nInclusions:\n${packageRequest.plan.features.map(feature=>`- ${feature}`).join('\n')}\nScope notes: ${packageRequest.plan.note}`:'\nPackage: Not selected'}`:'';
    const text = `NASYRTECH — PROJECT BRIEF\n\nName: ${form.get("name")}\nEmail: ${form.get("email")}\nCompany: ${form.get("company") || "Not specified"}\nServices: ${selectedServices.join(", ")}${packageDetails}\nBudget: ${form.get("budget")}\n\nProject overview:\n${form.get("message")}\n\nThis brief was prepared locally. It has not been submitted to NasyrTech.`;
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "nasyrtech-project-brief.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFormError("");
    setBriefReady(true);
  }

 return (<section
            className="section contact"
            id="contact"
            aria-labelledby="contact-heading"
          >
            <div className="contact-heading">
              <Heading id="contact-heading">
                <AnimatedWords text="Have a good idea?" play={ready} />
                <br />
                <AnimatedWords text="Let’s make it" play={ready} />{" "}
                <span>
                  <AnimatedWords text="great." play={ready} />
                </span>
              </Heading>
              <ArrowUpRight className="contact-arrow" weight="light" />
            </div>
            <div className="contact-grid">
              <div className="contact-copy">
                <p>
                  Tell us what you’re imagining.
                  <br />
                  We’ll help you figure out what’s next.
                </p>
                <div className="contact-mark" aria-hidden="true">
                  <Asterisk size={120} weight="bold" />
                </div>
                <p className="form-notice">
                  We’re getting ready to connect.
                  <br />
                  For now, create a project brief to keep.
                  <br />
                  Nothing is sent or stored.
                </p>
              </div>
              <noscript><p>Enable JavaScript to prepare and download a project brief. The form works locally on your device.</p></noscript>
              <form id="project-brief"
                onSubmit={downloadBrief}
                onChange={() => setBriefReady(false)}
              >
                {packageRequest&&selectedServices.includes(services[packageRequest.item.parent].title)&&<div className="brief-package-selection" role="status"><span>Your selected service</span><strong>{packageRequest.item.title}</strong>{packageRequest.plan?<><p>{packageRequest.plan.name} / {priceSummary(packageRequest.plan)}</p><p>{packageRequest.plan.summary}</p><small>No payment is taken. This package will be included in your downloaded brief.</small></>:<p>Choose a package on our pricing page or describe your project below.</p>}</div>}
                <div className="field-grid">
                  <label>
                    Your name
                    <input
                      name="name"
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      required
                      maxLength={100}
                    />
                  </label>
                  <label>
                    Email address
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="alex@company.com"
                      required
                      maxLength={254}
                    />
                  </label>
                  <label className="full">
                    Company <span>(optional)</span>
                    <input
                      name="company"
                      autoComplete="organization"
                      placeholder="Your company or next big thing"
                      maxLength={150}
                    />
                  </label>
                </div>
                <fieldset>
                  <legend>What can we help with?</legend>
                  <div className="choice-list">
                    {services.map((service) => (
                      <label className="choice" key={service.title}>
                        <input
                          type="checkbox"
                          name="services"
                          value={service.title}
                          checked={selectedServices.includes(service.title)}
                          onChange={(e) => {
                            setSelectedServices((v) =>
                              e.target.checked
                                ? [...v, service.title]
                                : v.filter((s) => s !== service.title),
                            );
                            setFormError("");
                          }}
                        />
                        <span>
                          {service.title}
                          <Plus size={14} />
                          <Check className="checked-icon" size={14} />
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Your budget</legend>
                  <div className="choice-list">
                    {[
                      "Under $2,000",
                      "$2,000–$5,000",
                      "$5,000–$10,000",
                      "$10,000+",
                      "Let’s discuss",
                    ].map((budget, i) => (
                      <label className="choice" key={budget}>
                        <input
                          type="radio"
                          name="budget"
                          value={budget}
                          required
                          defaultChecked={i === 4}
                        />
                        <span>{budget}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="message-field">
                  A little about your project
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="The idea, the challenge, the dream. We’re all ears."
                    required
                    minLength={10}
                    maxLength={5000}
                  />
                </label>
                {formError && (
                  <p className="form-error" role="alert">
                    {formError}
                  </p>
                )}
                <div className="form-submit">
                  <PhysicsButton type="submit" className="pill-button dark">
                    {briefReady
                      ? "Download brief again"
                      : "Create my project brief"}
                    <DownloadSimple size={19} />
                  </PhysicsButton>
                  <span>
                    Saved to your device.
                    <br />
                    No submission required.
                  </span>
                </div>
                <p className="form-status" role="status">
                  {briefReady
                    ? "Your project brief is ready. Download started; nothing has been sent."
                    : ""}
                </p>
              </form>
            </div>
          </section>);
}
