"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUp, Plus } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { demoPath, projects } from "@/config/projects";
import { pricing, extras, rupees } from "@/config/studio";
import { Signature } from "../Mark";
import { Photo } from "../Photo";
import { Contact } from "./Contact";

const services = [
  [
    "Custom Website Design",
    "We plan the pages around what customers ask you every day. Then we shape the type, colours and photography around the character of your business.",
  ],
  [
    "Website Development",
    "We build pages that feel quick on a phone, work with a keyboard and give customers a clear route from a search result to an enquiry.",
  ],
  [
    "E-commerce Development",
    "Customers can compare products, select sizes and check out from a phone. You get a way to update stock and track orders.",
  ],
  [
    "Digital Menus",
    "One QR code takes guests to a menu they can filter as they order. You can change prices and seasonal dishes without reprinting a thing.",
  ],
  [
    "Booking Systems",
    "Show available slots, collect service choices and send confirmations. Your team spends less time arranging appointments over messages.",
  ],
  [
    "Website Redesign",
    "We look for where visitors get stuck, simplify the pages and preserve valuable links when the new site goes live.",
  ],
  [
    "Website Maintenance",
    "Choose ongoing help with content changes, software updates and regular checks that forms, bookings and payments still work.",
  ],
];

function Work() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion:no-preference)", () => {
      document
        .querySelectorAll<HTMLElement>("[data-parallax]")
        .forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
    });
    return () => media.revert();
  }, []);
  return (
    <section id="work" className="studio-section work">
      <div className="kicker">01 / Portfolio</div>
      <div className="section-heading">
        <h2>
          Selected <em>work.</em>
        </h2>
        <p>
          Seven concept designs for fictional businesses. Open a live demo and
          try it as a customer.
        </p>
      </div>
      <div className="collection">
        {projects.map((item, i) => (
          <Link
            className={"work-link item" + i}
            key={item.slug}
            prefetch={false}
            href={demoPath(item)}
            aria-label={"View " + item.name + " live demo"}
          >
            <div className="work-image" data-preview>
              <div data-parallax>
                <Photo name={item.cover} />
              </div>
              <span className="work-brand">{item.name}</span>
              <small>
                0{i + 1} &nbsp; / &nbsp; {item.kind}
              </small>
            </div>
            <div className="work-info">
              <span>
                {item.name}
                <small>{item.features}</small>
              </span>
              <span>
                Live demo <ArrowUpRight size={17} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="services" className="studio-section studio-split">
      <div>
        <div className="kicker">02 / Services</div>
        <h2>
          What we <em>do.</em>
        </h2>
      </div>
      <div>
        {services.map(([name, copy], i) => (
          <div className="service" key={name}>
            <h3>
              <button
                aria-expanded={open === i}
                aria-controls={"s" + i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <small>0{i + 1}</small>
                {name}
                <Plus strokeWidth={1.4} />
              </button>
            </h3>
            <div id={"s" + i} aria-hidden={open !== i}>
              <p>{copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const steps = [
  [
    "Understand your business",
    "We talk through what you offer, how customers find you and what needs to happen when they visit your site.",
    "studio1",
  ],
  [
    "Design your website",
    "We map out the pages and show you a working design. You see how the site reads on a phone before development starts.",
    "studio2",
  ],
  [
    "Build and refine",
    "We build the pages, connect your tools and test each customer journey together, from the first tap to the last confirmation.",
    "studio3",
  ],
  [
    "Launch and support",
    "We connect your domain, run the final checks and show you how to manage updates. Ongoing care is available if you want it.",
    "studio0",
  ],
];
function Process() {
  const [current, set] = useState(0);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".step").forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 56%",
          end: "bottom 56%",
          onEnter: () => set(i),
          onEnterBack: () => set(i),
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section className="studio-section studio-split process" ref={ref}>
      <div className="process-still">
        <div className="kicker">04 / Our process</div>
        <h2>
          How it <em>works.</em>
        </h2>
        <div className="process-window">
          {steps.map(([title, , image], i) => (
            <Photo
              key={title}
              name={image}
              className={current === i ? "active" : ""}
            />
          ))}
        </div>
      </div>
      <div>
        {steps.map(([title, copy], i) => (
          <div
            className={"step " + (current === i ? "active" : "")}
            key={title}
          >
            <small>0{i + 1} / 04</small>
            <h3>{title}</h3>
            <p>{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Body() {
  const [plan, choose] = useState("");
  return (
    <>
      <Work />
      <Services />
      <section id="pricing" className="studio-section pricing">
        <div className="kicker">03 / Pricing</div>
        <div className="section-heading">
          <h2>
            Project <em>pricing.</em>
          </h2>
          <p>
            Starting prices in Indian rupees. We’ll confirm the scope and cost
            with you before work begins.
          </p>
        </div>
        {pricing.map((tier, i) => (
          <div className="price-line" key={tier.name}>
            <h3>
              <small>0{i + 1}</small>
              {tier.name}
            </h3>
            <ul>
              {tier.includes.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div>
              {rupees(tier.amount)}
              <small>onwards</small>
            </div>
            <a
              className="round"
              aria-label={"Discuss " + tier.name}
              href="#contact"
              onClick={() => choose(tier.name)}
            >
              <ArrowUpRight size={20} />
            </a>
          </div>
        ))}
        <div className="extras">
          <strong>Separate costs</strong>
          {extras.map(([name, detail]) => (
            <p key={name}>
              {name}
              <small>{detail}</small>
            </p>
          ))}
        </div>
      </section>
      <Process />
      <section id="about" className="studio-section studio-split about">
        <div>
          <div className="kicker">05 / About</div>
          <h2>
            Steeep <em>Studio.</em>
          </h2>
        </div>
        <div>
          <p>
            We’re an independent web design and development studio based in
            Hyderabad, India.
          </p>
          <p>
            We start with the small details that matter to your customers. Can
            they read the menu on a phone in bright sunlight? Can they book a
            weekend appointment without calling? Those questions guide how we
            design, write and build each page.
          </p>
          <a className="text-link" href="#contact">
            Work with us <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      <Contact plan={plan} choose={choose} />
      <footer className="studio-footer">
        <Signature />
        <span>Hyderabad, India</span>
        <a className="flex items-center gap-2" href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
