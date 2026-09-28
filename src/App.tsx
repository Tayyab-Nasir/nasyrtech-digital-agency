import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Asterisk,
  Check,
  DownloadSimple,
  Minus,
  Pause,
  Play,
  Plus,
  X,
} from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, services, articles } from "./content";
import HeroFilm from "./HeroFilm";

gsap.registerPlugin(ScrollTrigger);
const Sculpture = lazy(() => import("./Sculpture"));
const navItems = [
  ["The studio", "about"],
  ["Our work", "work"],
  ["What we do", "services"],
  ["Ideas", "ideas"],
];

function AnimatedWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span className="word-group">
      {words.map((word, index) => (
        <span className="word-unit" key={`${word}-${index}`}>
          <span className="word-motion">{word}</span>
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [dialogContent, setDialogContent] = useState<{
    title: string;
    image?: string;
    tag?: string;
    body: string[];
  } | null>(null);
  const [motion, setMotion] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [sceneVisible, setSceneVisible] = useState(false);
  const [briefReady, setBriefReady] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!preference.matches);
    preference.addEventListener("change", update);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSceneVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" },
    );
    if (stage.current) observer.observe(stage.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!motion) return;
    let removePointerListeners = () => {};
    let textObserver: IntersectionObserver;
    const context = gsap.context(() => {
      // Keep display copy readable even when a background tab pauses its timeline.
      gsap.set(".hero-line, .hero-caption", { opacity: 1 });
      const heroEntrance = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroEntrance.fromTo(
        ".hero-word",
        { y: 30, rotation: 1.8, transformOrigin: "50% 100%" },
        {
          y: 0,
          rotation: 0,
          duration: 1.35,
          stagger: 0.11,
          clearProps: "transform,transformOrigin",
        },
      );
      heroEntrance.fromTo(
        ".hero-caption p, .cinematic-cta",
        { y: 20 },
        {
          y: 0,
          duration: 1,
          stagger: 0.12,
          clearProps: "transform",
        },
        0.45,
      );
      heroEntrance.fromTo(
        ".hero-underline",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "expo.out",
        },
        0.75,
      );
      const textEntrances = new Map<Element, () => void>();
      textObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const animate = textEntrances.get(entry.target);
            if (animate) context.add(animate);
            textObserver.unobserve(entry.target);
            textEntrances.delete(entry.target);
          });
        },
        { rootMargin: "0px 0px -7% 0px", threshold: 0 },
      );
      const onTextEnter = (element: Element, animate: () => void) => {
        textEntrances.set(element, animate);
        textObserver.observe(element);
      };
      gsap.utils.toArray<HTMLElement>(".word-group").forEach((group) => {
        onTextEnter(group, () => {
          gsap.fromTo(
            group.querySelectorAll(".word-motion"),
            { y: 22, rotation: 1.2, transformOrigin: "0% 100%" },
            {
              y: 0,
              rotation: 0,
              duration: 0.95,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform,transformOrigin",
            },
          );
        });
      });
      gsap.utils
        .toArray<HTMLElement>(
          ".about-bottom p, .principles p, .process-steps p, .section-intro p",
        )
        .forEach((paragraph) => {
          onTextEnter(paragraph, () => {
            gsap.fromTo(
              paragraph,
              { y: 16 },
              {
                y: 0,
                duration: 0.8,
                ease: "power3.out",
                clearProps: "transform",
              },
            );
          });
        });
      const match = gsap.matchMedia();
      match.add("(min-width: 800px)", () => {
        gsap.fromTo(
          ".showcase",
          { rotate: -3, scale: 0.94 },
          {
            rotate: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".showcase",
              start: "top 85%",
              end: "top 18%",
              scrub: 1,
            },
          },
        );
        gsap.utils.toArray<HTMLElement>(".project-image img").forEach((el) =>
          gsap.fromTo(
            el,
            { yPercent: -5, scale: 1.12 },
            {
              yPercent: 5,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          ),
        );
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) =>
        onTextEnter(el, () => {
          gsap.fromTo(
            el,
            { y: 18 },
            {
              y: 0,
              duration: 0.95,
              ease: "power3.out",
              clearProps: "transform",
            },
          );
        }),
      );
      gsap.fromTo(
        ".manifesto-word",
        { color: "#5c6b7c" },
        {
          color: "#151515",
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: ".manifesto",
            start: "top 72%",
            end: "bottom 62%",
            scrub: 0.5,
          },
        },
      );
      const follower =
        root.current?.querySelector<HTMLElement>(".cursor-follower");
      if (follower && window.matchMedia("(pointer: fine)").matches) {
        const moveX = gsap.quickTo(follower, "x", {
          duration: 0.25,
          ease: "power3.out",
        });
        const moveY = gsap.quickTo(follower, "y", {
          duration: 0.25,
          ease: "power3.out",
        });
        const move = (event: PointerEvent) => {
          moveX(event.clientX);
          moveY(event.clientY);
          follower.classList.add("visible");
        };
        const leave = () => follower.classList.remove("visible");
        document.addEventListener("pointermove", move, { passive: true });
        document.addEventListener("pointerleave", leave);
        removePointerListeners = () => {
          document.removeEventListener("pointermove", move);
          document.removeEventListener("pointerleave", leave);
        };
      }
    }, root);
    return () => {
      removePointerListeners();
      textObserver?.disconnect();
      context.revert();
    };
  }, [motion]);

  useEffect(() => {
    if (dialogContent && dialog.current && !dialog.current.open)
      dialog.current.showModal();
  }, [dialogContent]);
  function closeDialog() {
    dialog.current?.close();
    setDialogContent(null);
  }
  function showProject(index: number) {
    const p = projects[index];
    setDialogContent({
      title: p.name,
      tag: p.type + " · Concept study",
      image: p.image,
      body: p.body,
    });
  }
  function downloadBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedServices.length) {
      setFormError(
        "Choose at least one service so your brief has a clear starting point.",
      );
      return;
    }
    const form = new FormData(event.currentTarget);
    const text = `NASYRTECH — PROJECT BRIEF\n\nName: ${form.get("name")}\nEmail: ${form.get("email")}\nCompany: ${form.get("company") || "Not specified"}\nServices: ${selectedServices.join(", ")}\nBudget: ${form.get("budget")}\n\nProject overview:\n${form.get("message")}\n\nThis brief was prepared locally. It has not been submitted to NasyrTech.`;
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
  const statement =
    "We make brands impossible to scroll past. And experiences worth staying for.";

  return (
    <div ref={root} data-motion={motion ? "on" : "off"}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="cursor-follower" aria-hidden="true" />
      <header className="site-header" id="top">
        <a className="wordmark" href="#top" aria-label="NasyrTech home">
          nasyrtech<span>™</span>
        </a>
        <nav aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <a key={id} className="text-link" href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">
          <span className="accent-dot" /> Let's talk <ArrowUpRight size={18} />
        </a>
        <button
          className="menu-trigger icon-button"
          aria-label="Open navigation"
          onClick={() => menu.current?.showModal()}
        >
          <Plus size={24} />
        </button>
      </header>
      <main id="main">
        <section className="hero cinematic-hero" aria-labelledby="hero-title">
          <HeroFilm motion={motion} />
          <div className="hero-veil" aria-hidden="true" />
          <div className="cinematic-content">
            <h1 id="hero-title">
              <span className="hero-line">
                <span className="hero-word">Big</span>{" "}
                <span className="hero-word">ideas.</span>
              </span>
              <span className="hero-line">
                <span className="hero-word">Built</span>{" "}
                <span className="hero-word">to</span>{" "}
                <span className="hero-word hero-emphasis">
                  matter<span className="period">.</span>
                  <span className="hero-underline" aria-hidden="true" />
                </span>
              </span>
            </h1>
            <div className="hero-caption">
              <p>
                We turn ambitious ideas into brands,
                <br />
                digital experiences, and things people love.
              </p>
              <a className="cinematic-cta" href="#contact">
                Make something great <ArrowUpRight size={21} />
              </a>
            </div>
          </div>
          <div className="hero-base">
            <p className="hero-services">
              Branding <span>·</span> Digital <span>·</span> Motion{" "}
              <span>·</span> Beyond
            </p>
            <div className="hero-bottom-line">
              <span>Independent minds. Extraordinary possibilities.</span>
              <a href="#showcase" className="hero-discover">
                Explore the possibilities <ArrowDown size={18} />
              </a>
              <button
                className="hero-motion"
                onClick={() => setMotion((v) => !v)}
                aria-label={motion ? "Pause motion" : "Enable motion"}
              >
                {motion ? (
                  <Pause size={14} weight="fill" />
                ) : (
                  <Play size={14} weight="fill" />
                )}
                <span>{motion ? "Pause motion" : "Enable motion"}</span>
              </button>
            </div>
          </div>
        </section>
        <section
          className="showcase-section"
          id="showcase"
          aria-label="Creative showcase"
        >
          <div className="showcase-wrap" ref={stage}>
            <div className="showcase">
              <div className="showcase-top">
                <Asterisk size={38} weight="bold" />
              </div>
              <div className="sculpture-slot" aria-hidden="true">
                {sceneVisible && (
                  <Suspense fallback={null}>
                    <Sculpture motion={motion} />
                  </Suspense>
                )}
              </div>
              <h2>
                <AnimatedWords text="Good is expected." />
                <br />
                <AnimatedWords text="Make it" />{" "}
                <em>
                  <AnimatedWords text="matter." />
                </em>
              </h2>
              <div className="showcase-bottom">
                <span>
                  Ideas that move.
                  <br />
                  Experiences that stay.
                </span>
                <a className="glass-button" href="#work">
                  Explore our work <ArrowUpRight size={24} />
                </a>
                <button
                  className="motion-control"
                  onClick={() => setMotion((v) => !v)}
                  aria-label={motion ? "Pause animations" : "Enable animations"}
                  title={motion ? "Pause animations" : "Enable animations"}
                >
                  {motion ? (
                    <Pause size={18} weight="fill" />
                  ) : (
                    <Play size={18} weight="fill" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
        <div className="expertise-strip" aria-label="Creative services">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1}>
                {[
                  "Branding",
                  "Websites",
                  "Apps",
                  "Marketing",
                  "Animation",
                  "Games",
                ].map((word) => (
                  <span key={word}>
                    {word}
                    <Asterisk size={24} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <section
          className="section work"
          id="work"
          aria-labelledby="work-heading"
        >
          <div className="section-heading reveal">
            <h2 id="work-heading">
              <AnimatedWords text="A little taste" />
              <br />
              <AnimatedWords text="of" />{" "}
              <span className="soft-word">
                <AnimatedWords text="what’s possible." />
              </span>
            </h2>
            <div className="section-intro">
              <p>
                Different challenges.
                <br />
                The same obsession with the details.
              </p>
              <span className="small-note">
                Selected concept studies / 2026
              </span>
            </div>
          </div>
          <div className="project-grid">
            {projects.map((project, i) => (
              <button
                className={`project-card project-${i} reveal`}
                key={project.name}
                onClick={() => showProject(i)}
                aria-label={`Explore ${project.name} concept study`}
              >
                <div className="project-image">
                  <img
                    src={project.image}
                    alt={project.alt}
                    width="1200"
                    height="800"
                    loading="lazy"
                  />
                  <span className="project-view">
                    Explore project <ArrowUpRight size={22} />
                  </span>
                  <div className="project-badges">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="project-meta">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>
                  <ArrowUpRight size={29} />
                </div>
              </button>
            ))}
          </div>
          <div className="work-footnote">
            <span>Original explorations of our creative capabilities.</span>
            <a className="text-link" href="#contact">
              Your brand could be next <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
        <section
          className="section services"
          id="services"
          aria-labelledby="services-heading"
        >
          <div className="services-intro reveal">
            <h2 id="services-heading">
              <AnimatedWords text="Big picture." />
              <br />
              <span className="soft-word">
                <AnimatedWords text="Every little detail." />
              </span>
            </h2>
            <p>
              From the first sketch to the final launch.
              <br />
              Everything your brand needs, working together.
            </p>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <details
                className="service-row"
                key={service.title}
                onToggle={() => ScrollTrigger.refresh()}
              >
                <summary>
                  <span className="service-title">
                    <AnimatedWords text={service.title} />
                  </span>
                  <span className="service-summary">{service.preview}</span>
                  <span className="service-toggle">
                    <Plus size={23} className="plus" />
                    <Minus size={23} className="minus" />
                  </span>
                </summary>
                <div className="service-expanded">
                  <p>{service.description}</p>
                  <div className="service-tags">
                    {service.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                    <a
                      href="#contact"
                      className="text-link"
                      onClick={() =>
                        setSelectedServices((v) =>
                          v.includes(service.title) ? v : [...v, service.title],
                        )
                      }
                    >
                      Let’s build it <ArrowUpRight size={18} />
                    </a>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>
        <section
          className="section about"
          id="about"
          aria-labelledby="about-heading"
        >
          <div className="about-label">
            <Asterisk size={44} weight="bold" />
          </div>
          <h2 className="manifesto" id="about-heading">
            {statement.split(" ").map((word, i) => (
              <span className="manifesto-word" key={i}>
                {word}{" "}
              </span>
            ))}
          </h2>
          <div className="about-bottom">
            <p>
              We’re NasyrTech. A meeting of curious minds, thoughtful design,
              and serious technical craft. We connect the way your brand looks
              with the way it works.
            </p>
            <div>
              <p>
                One collaborative team. From the identity on your packaging to
                the app in your customer’s pocket, we make the whole experience
                feel like you.
              </p>
              <a className="pill-button" href="#contact">
                Meet your next creative partner <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="principles">
            <div>
              <h3>Made for you.</h3>
              <p>
                Your goals shape the work. Every decision starts with
                understanding your business.
              </p>
            </div>
            <div>
              <h3>Built to work.</h3>
              <p>
                Creative ambition meets useful, accessible experiences, on every
                screen.
              </p>
            </div>
            <div>
              <h3>Better, together.</h3>
              <p>
                Clear conversations. Shared ideas. A collaborative process from
                start to finish.
              </p>
            </div>
          </div>
        </section>
        <section className="process-band" aria-labelledby="process-heading">
          <div className="section process-inner">
            <h2 id="process-heading">
              <AnimatedWords text="From “what if”" />
              <br />
              <AnimatedWords text="to" />{" "}
              <span>
                <AnimatedWords text="“it’s live.”" />
              </span>
            </h2>
            <div className="process-steps">
              {[
                [
                  "01",
                  "Discover",
                  "We listen, ask the right questions, and find what makes your brand matter.",
                ],
                [
                  "02",
                  "Create",
                  "We explore the ideas, shape the direction, and make every interaction count.",
                ],
                [
                  "03",
                  "Build",
                  "We bring it to life, test the details, and put it in the hands of real people.",
                ],
                [
                  "04",
                  "Evolve",
                  "We learn from the launch and keep making the experience better.",
                ],
              ].map(([num, title, body]) => (
                <div key={num}>
                  <span className="step-number">{num}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section
          className="section ideas"
          id="ideas"
          aria-labelledby="ideas-heading"
        >
          <div className="section-heading">
            <h2 id="ideas-heading">
              <AnimatedWords text="A few things" />
              <br />
              <span className="soft-word">
                <AnimatedWords text="on our minds." />
              </span>
            </h2>
            <p>
              Perspectives on making
              <br />
              better brands and digital experiences.
            </p>
          </div>
          <div className="article-list">
            {articles.map((article) => (
              <button
                key={article.title}
                className="article"
                onClick={() => setDialogContent(article)}
              >
                <h3>
                  <AnimatedWords text={article.title} />
                </h3>
                <span>{article.tag}</span>
                <ArrowUpRight size={26} />
              </button>
            ))}
          </div>
        </section>
        <section
          className="section contact"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <div className="contact-heading">
            <h2 id="contact-heading">
              <AnimatedWords text="Have a good idea?" />
              <br />
              <AnimatedWords text="Let’s make it" />{" "}
              <span>
                <AnimatedWords text="great." />
              </span>
            </h2>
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
            <form
              onSubmit={downloadBrief}
              onChange={() => setBriefReady(false)}
            >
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
                <button type="submit" className="pill-button dark">
                  {briefReady
                    ? "Download brief again"
                    : "Create my project brief"}
                  <DownloadSimple size={19} />
                </button>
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
        </section>
      </main>
      <footer className="footer">
        <div className="footer-top">
          <a className="wordmark" href="#top" aria-label="NasyrTech home">
            nasyrtech<span>™</span>
          </a>
          <p>Good people. Bold ideas. Great work.</p>
          <a className="back-to-top" href="#top">
            Back to top <ArrowUp size={18} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} NasyrTech</span>
          <span>Built with curiosity. Made to matter.</span>
          <div>
            <button onClick={() => setMotion((v) => !v)}>
              {motion ? "Pause motion" : "Enable motion"}
            </button>
            <button
              onClick={() =>
                setDialogContent({
                  title: "Your privacy",
                  tag: "Website information",
                  body: [
                    "This preview does not send form entries to a server, use analytics, or store your project details. Your project brief is created in your browser and downloaded only when you request it.",
                    "The portfolio images are original concept artwork. The project studies illustrate creative directions and do not represent commissioned client work.",
                    "The hero artwork is served from the remote CloudFront URLs supplied for this site. Loading it makes ordinary media requests to that provider. Contact details and a full business privacy policy will be added before direct inquiries are enabled.",
                  ],
                })
              }
            >
              Privacy
            </button>
          </div>
        </div>
      </footer>
      <dialog
        className="detail-dialog"
        ref={dialog}
        aria-labelledby="dialog-title"
        onCancel={closeDialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDialog();
        }}
        onClose={() => setDialogContent(null)}
      >
        <div className="dialog-inner">
          <button
            autoFocus
            className="dialog-close icon-button"
            onClick={closeDialog}
            aria-label="Close details"
          >
            <X size={23} />
          </button>
          {dialogContent && (
            <>
              <h2 id="dialog-title">{dialogContent.title}</h2>
              <span className="dialog-tag">{dialogContent.tag}</span>
              {dialogContent.image && (
                <img
                  src={dialogContent.image}
                  width="1200"
                  height="800"
                  alt={`${dialogContent.title} concept artwork`}
                />
              )}
              <div className="dialog-body">
                {dialogContent.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              {dialogContent.image && (
                <a
                  className="pill-button dark"
                  href="#contact"
                  onClick={closeDialog}
                >
                  Create something like this <ArrowUpRight size={18} />
                </a>
              )}
            </>
          )}
        </div>
      </dialog>
      <dialog className="menu-dialog" ref={menu} aria-label="Navigation">
        <div className="menu-header">
          <span className="wordmark">
            nasyrtech<span>™</span>
          </span>
          <button
            className="icon-button"
            autoFocus
            onClick={() => menu.current?.close()}
            aria-label="Close navigation"
          >
            <X size={28} />
          </button>
        </div>
        <nav>
          {[...navItems, ["Let’s talk", "contact"]].map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => menu.current?.close()}>
              {label}
              <ArrowUpRight size={25} />
            </a>
          ))}
        </nav>
        <p>Ideas made extraordinary.</p>
      </dialog>
    </div>
  );
}
