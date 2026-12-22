"use client";
import { onInteraction } from "../onInteraction";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useCallback,
  useLayoutEffect,
} from "react";
import { useAnimate } from "framer-motion/mini";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  Pause,
  Play,
  X,
} from "lucide-react";
import { Photo } from "../Photo";
import { Signature } from "../Mark";
import { projects, demoPath } from "@/config/projects";
import { pricing, rupees } from "@/config/studio";
import { track } from "../Analytics";

const pages = ["Work", "Services", "Pricing", "About"];
function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const links = pages.map((label, i) => (
    <a
      key={label}
      style={{ animationDelay: i * 50 + "ms" }}
      href={"#" + label.toLowerCase()}
    >
      {label}
    </a>
  ));
  function close() {
    menu.current?.close();
  }
  return (
    <header className="mast">
      <Signature />
      <nav aria-label="Main" className="desktop-nav">
        {links}
      </nav>
      <a className="pill" data-magnetic href="#contact">
        Let’s Talk <ArrowUpRight size={18} />
      </a>
      <button
        type="button"
        className="mobile-toggle"
        aria-label="Open navigation"
        aria-expanded={open}
        onClick={() => {
          menu.current?.showModal();
          setOpen(true);
        }}
      >
        <Menu />
      </button>
      <dialog
        ref={menu}
        className="mobile-panel"
        aria-label="Navigation"
        onClose={() => setOpen(false)}
        onClickCapture={(e) => {
          if ((e.target as Element).closest("a")) close();
        }}
      >
        <div className="flex justify-between items-center">
          <Signature />
          <button
            type="button"
            className="p-3"
            aria-label="Close navigation"
            onClick={close}
          >
            <X />
          </button>
        </div>
        <nav>
          {links}
          <a href="#contact">Let’s Talk ↗</a>
        </nav>
        <small>Hyderabad, India</small>
      </dialog>
    </header>
  );
}

export function CoffeeLogo() {
  return (
    <span className="coffee-logo">
      Ember <i>&amp;</i> Oak
    </span>
  );
}

function RoastSeal() {
  return (
    <svg
      className="roast-seal"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <defs>
        <path id="seal" d="M50 50m-39 0a39 39 0 1 1 78 0a39 39 0 1 1 -78 0" />
      </defs>
      <text
        fontSize="9.6"
        fontWeight="500"
        letterSpacing="2.3"
        stroke="none"
        fill="currentColor"
      >
        <textPath href="#seal" textLength="244">
          SPECIALTY COFFEE · HYDERABAD ·{" "}
        </textPath>
      </text>
      <g strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M34 71Q53 58 59 36M53 51Q64 40 74 48Q68 60 53 51ZM46 60Q30 55 35 38Q49 42 46 60ZM56 43Q51 29 66 25Q68 38 56 43Z" />
        <path d="m46 60-7-13m16 4 13-2M55 44l7-12" />
        <circle cx="51" cy="63" r="4" />
        <circle cx="60" cy="60" r="4" />
        <circle cx="48" cy="42" r="3" />
      </g>
    </svg>
  );
}

const lines = [
  <>
    Slow mornings.
    <br />
    <i>Good coffee.</i>
  </>,
  <>
    An evening
    <br />
    in the Deccan.
  </>,
  <>
    A little slice
    <br />
    of joy.
  </>,
  <>
    BUILT
    <br />
    TO MOVE.
  </>,
  <>
    Hair, in its
    <br />
    <i>element.</i>
  </>,
  <>STILLFORM</>,
  <>
    Space to
    <br />
    come home to.
  </>,
];
const actions = [
  "View menu",
  "Discover the menu",
  "Shop the bakery",
  "Start training",
  "Book a visit",
  "Explore collection",
  "Find a home",
];
function Scene({ index }: { index: number }) {
  const project = projects[index];
  return (
    <div className={"scene scene" + index} aria-hidden="true">
      <Photo
        name={project.cover}
        alt={project.name + " website preview"}
        eager
      />
      <div className="scene-top">
        {!index ? <CoffeeLogo /> : project.name}
        <span />
      </div>
      <div className="scene-bottom">
        <p>{lines[index]}</p>
        <span>
          {actions[index]} <ArrowUpRight size={14} />
        </span>
      </div>
      {!index && <RoastSeal />}
    </div>
  );
}
function Showcase() {
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: -1 });
  const [scope, animate] = useAnimate<HTMLAnchorElement>();
  const [paused, pause] = useState(false);
  const start = useRef<number | null>(null);

  const ref = useRef<HTMLElement>(null);
  const project = projects[index];
  const manual = useRef(false);
  const next = useCallback((step: number) => {
    const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
    setSlide((now) => ({
      index: (now.index + step + projects.length) % projects.length,
      previous: reduced ? -1 : now.index,
    }));
  }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    return onInteraction(({ ScrollTrigger }) => {
      const t = ScrollTrigger.create({
        trigger: ref.current,
        start: "top -12%",
        end: "bottom 15%",
        onEnter: () => {
          if (!manual.current) next(1);
        },
        onLeaveBack: () => {
          if (!manual.current) next(-1);
        },
      });
      return () => t.kill();
    });
  }, [next]);
  useLayoutEffect(() => {
    const node = scope.current.lastElementChild as HTMLElement | null;
    if (previous === -1 || !node) return;
    let live = true;
    const animation = animate(
      node,
      { opacity: [0, 1], transform: ["scale(1.045)", "scale(1)"] },
      { duration: 0.55, ease: [0.33, 0.05, 0.18, 1] },
    );
    animation.then(() => {
      if (live)
        setSlide((now) =>
          now.index === index ? { index, previous: -1 } : now,
        );
    });
    return () => {
      live = false;
      animation.cancel();
    };
  }, [index, previous, scope, animate]);
  return (
    <figure
      className="showcase"
      ref={ref}
      aria-label="Featured concept websites"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          next(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <Link
        className="stage"
        ref={scope}
        data-preview
        href={demoPath(project)}
        prefetch={false}
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (start.current === null) return;
          const delta = e.changedTouches[0].clientX - start.current;
          if (Math.abs(delta) > 60) next(delta > 0 ? -1 : 1);
          start.current = null;
        }}
      >
        <span className="sr-only">Open {project.name} live demo</span>
        {previous !== -1 && <Scene key={previous} index={previous} />}
        <Scene key={index} index={index} />
      </Link>
      <figcaption>
        <span className="meter">
          0{index + 1}
          <span>
            <i style={{ width: ((index + 1) / projects.length) * 100 + "%" }} />
          </span>
          <b>07</b>
        </span>
        <span className="scene-label" aria-live="polite">
          {project.name} <span>{project.kind} concept</span>
        </span>
        <button
          type="button"
          className="pause-showcase"
          aria-label={
            paused ? "Resume scroll transitions" : "Pause scroll transitions"
          }
          onClick={() => {
            manual.current = !paused;
            pause(!paused);
          }}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
        <button
          type="button"
          aria-label="Previous project"
          onClick={() => next(-1)}
        >
          <ArrowLeft size={19} />
        </button>
        <button type="button" aria-label="Next project" onClick={() => next(1)}>
          <ArrowRight size={19} />
        </button>
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <div id="home" className="landing">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Header />
      <section className="hero" aria-labelledby="hero-title">
        <div className="pitch">
          <div className="eyebrow">
            <span className="pulse" />
            Independent web studio
          </div>
          <h1 id="hero-title">
            <span>
              <b>Websites that</b>
            </span>{" "}
            <span>
              <b>turn visitors into</b>
            </span>{" "}
            <span>
              <b>
                <em>customers.</em>
              </b>
            </span>
          </h1>
          <p>
            We design and develop custom websites for cafés, restaurants,
            salons, gyms and growing businesses in Hyderabad and across India.
          </p>
          <small className="starting-price">
            Websites starting at {rupees(pricing[0].amount)}
          </small>
          <div className="hero-actions">
            <a
              className="pill hot"
              data-magnetic
              href="#contact"
              onClickCapture={() => track("free_quote")}
            >
              Get a Free Quote <ArrowUpRight size={18} />
            </a>
            <a className="text-link" href="#work">
              Explore Our Work <ArrowDown size={18} />
            </a>
          </div>
        </div>
        <Showcase />
      </section>
    </div>
  );
}
