"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { Photo } from "../Photo";
import { Signature } from "../Mark";
import { projects, demoPath } from "@/config/projects";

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
        onClick={(e) => {
          if ((e.target as Element).closest("a")) close();
        }}
      >
        <div className="flex justify-between items-center">
          <Signature />
          <button className="p-3" aria-label="Close navigation" onClick={close}>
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
function Showcase() {
  const [index, show] = useState(0);
  const start = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const project = projects[index];
  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const t = ScrollTrigger.create({
      trigger: ref.current,
      start: "top -12%",
      end: "bottom 15%",
      onEnter: () => show((i) => (i + 1) % projects.length),
      onLeaveBack: () =>
        show((i) => (i + projects.length - 1) % projects.length),
    });
    return () => t.kill();
  }, [reduced]);
  function next(step: number) {
    show((i) => (i + step + projects.length) % projects.length);
  }
  return (
    <figure
      className="showcase"
      ref={ref}
      aria-label="Featured concept websites"
      aria-roledescription="carousel"
    >
      <Link
        className="stage"
        data-preview
        href={demoPath(project)}
        aria-label={"Open " + project.name + " live demo"}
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
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className={"scene scene" + index}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.045 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduced ? 0 : 0.55,
              ease: [0.33, 0.05, 0.18, 1],
            }}
          >
            <Photo name={project.cover} eager />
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
          </motion.div>
        </AnimatePresence>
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
        <button aria-label="Previous project" onClick={() => next(-1)}>
          <ArrowLeft size={19} />
        </button>
        <button aria-label="Next project" onClick={() => next(1)}>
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
              <b>Good businesses</b>
            </span>{" "}
            <span>
              <b>deserve better</b>
            </span>{" "}
            <span>
              <b>
                <em>websites.</em>
              </b>
            </span>
          </h1>
          <p>
            Websites designed around your business, your customers and the way
            you work.
          </p>
          <div className="hero-actions">
            <a className="pill hot" data-magnetic href="#work">
              Explore our work <ArrowDown size={18} />
            </a>
            <a className="text-link" href="#contact">
              Discuss a project <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <Showcase />
      </section>
    </div>
  );
}
