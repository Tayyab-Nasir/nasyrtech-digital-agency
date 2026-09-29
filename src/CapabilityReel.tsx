import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as m, useInView } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Pause,
  Play,
} from "@phosphor-icons/react";
import { AnimatedWords, useSiteMotion } from "./MotionExperience";
import { projects } from "./content";

const slides = [
  {
    label: "Brand",
    title: "Make your mark.",
    lines: ["Make your", "mark."],
    body: "An identity people recognise. A story they remember. From your first logo to every detail your customers hold.",
    tags: ["Identity", "Packaging", "Merchandise"],
    project: 0,
  },
  {
    label: "Digital",
    title: "Make it work.",
    lines: ["Make it", "work."],
    body: "Websites and apps that feel as good as they look. Thoughtful interfaces, purposeful interactions, and a clear path forward.",
    tags: ["Websites", "Applications", "E-commerce"],
    project: 1,
  },
  {
    label: "Motion & play",
    title: "Make them feel it.",
    lines: ["Make them", "feel it."],
    body: "Give your ideas a life of their own. Campaigns, animation, and interactive worlds that invite people to take part.",
    tags: ["Animation", "Marketing", "Games"],
    project: 2,
  },
];

export function CreativeTicker() {
  const words = ["BRAND", "BUILD", "MOVE", "PLAY"];
  return (
    <section className="creative-ticker" aria-label="Brand, build, move, play">
      {[false, true].map((reverse) => (
        <div
          className={`ticker-lane ${reverse ? "ticker-outline" : ""}`}
          key={String(reverse)}
          aria-hidden="true"
        >
          <div className="ticker-track">
            {[0, 1, 2, 3].map((copy) => (
              <div className="ticker-copy" key={copy}>
                {words.map((word) => (
                  <span key={word}>
                    {word}
                    <Asterisk weight="bold" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default function CapabilityReel() {
  const enabled = useSiteMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [auto, setAuto] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const playing = auto && enabled && inView && !hovered && !focused;
  function go(next: number, manual = true) {
    setDirection(next >= index ? 1 : -1);
    setIndex((next + slides.length) % slides.length);
    if (manual) setAuto(false);
  }
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        setDirection(1);
        setIndex((value) => (value + 1) % slides.length);
      }
    }, 6500);
    return () => clearInterval(timer);
  }, [playing, index]);
  const slide = slides[index],
    project = projects[slide.project];
  return (
    <section
      ref={ref}
      id="possibilities"
      className="capability-reel section"
      aria-roledescription="carousel"
      aria-label="Explore our capabilities"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          go(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
    >
      <div className="reel-heading">
        <h2>
          <AnimatedWords text="One studio." />
          <br />
          <span className="soft-word">
            <AnimatedWords text="Endless possibilities." />
          </span>
        </h2>
        <p>
          Find your next move.
          <br />
          <span>Drag to explore, or pick a direction.</span>
        </p>
      </div>
      <div className="reel-tabs" role="group" aria-label="Choose a capability">
        {slides.map((item, i) => (
          <button
            key={item.label}
            aria-pressed={i === index}
            onClick={() => go(i)}
          >
            {item.label}
            {i === index && (
              <m.span
                className="reel-tab-line"
                layoutId="active-capability"
                transition={{ type: "spring", stiffness: 380, damping: 35 }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="capability-stage" data-cursor="DRAG" data-native-scroll>
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <m.div
            className="capability-slide"
            key={index}
            custom={direction}
            initial={enabled ? { x: direction * 80, opacity: 0 } : false}
            animate={{ x: 0, opacity: 1 }}
            exit={enabled ? { x: direction * -60, opacity: 0 } : undefined}
            transition={{
              duration: enabled ? 0.42 : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={enabled ? 0.12 : 0}
            onDragEnd={(_, info) => {
              if (
                Math.abs(info.offset.x) > 45 ||
                Math.abs(info.velocity.x) > 250
              )
                go(index + (info.offset.x < 0 ? 1 : -1));
            }}
          >
            <div className="capability-copy">
              <span className="reel-count">
                0{index + 1} <span>/ 03</span>
              </span>
              <h3 aria-label={slide.title}>
                {slide.lines.map((line, i) => (
                  <span key={line}>
                    {line}
                    {i === 0 ? " " : ""}
                  </span>
                ))}
              </h3>
              <p>{slide.body}</p>
              <div className="reel-tags">
                {slide.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a className="reel-cta" href="#contact" data-cursor="↗">
                Let’s make it happen <ArrowUpRight size={23} />
              </a>
            </div>
            <div className="capability-art">
              <m.img
                src={project.image}
                alt={project.alt}
                width="1200"
                height="800"
                loading="lazy"
                draggable={false}
                initial={enabled ? { scale: 1.16 } : false}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              />
              <span className="reel-art-label">
                {project.name} / Concept exploration
              </span>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
      <div className="reel-controls">
        <div className="reel-progress" aria-hidden="true">
          {slides.map((item, i) => (
            <span key={item.label} className={index === i ? "current" : ""} />
          ))}
        </div>
        <span className="sr-only" aria-live={auto ? "off" : "polite"}>
          {slide.label}, slide {index + 1} of 3
        </span>
        <button
          className="reel-play"
          onClick={() => setAuto((value) => !value)}
          disabled={!enabled}
          aria-label={
            !enabled
              ? "Slider autoplay paused with page motion"
              : auto
                ? "Pause slider autoplay"
                : "Start slider autoplay"
          }
        >
          {auto ? <Pause size={17} /> : <Play size={17} />}
        </button>
        <button
          className="reel-arrow"
          onClick={() => go(index - 1)}
          aria-label="Previous capability"
        >
          <ArrowLeft size={23} />
        </button>
        <button
          className="reel-arrow"
          onClick={() => go(index + 1)}
          aria-label="Next capability"
        >
          <ArrowRight size={23} />
        </button>
      </div>
    </section>
  );
}
