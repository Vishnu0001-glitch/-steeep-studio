"use client";
import { onInteraction, refreshScroll } from "../onInteraction";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ArrowUp, Plus } from "lucide-react";
import {
  pricing,
  rupees,
  owner,
  extras,
  policies,
  intro,
} from "@/config/studio";
import { questions } from "@/config/questions";
import { Photo } from "../Photo";
import { Signature } from "../Mark";
import { Contact } from "./Contact";
import { Direct } from "./Direct";
import { Work } from "./Work";
import { Consent, track } from "../Analytics";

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

function Accordion({
  id,
  items,
  active,
  toggle,
  title,
  kicker,
}: {
  id: string;
  items: string[][];
  active: number;
  toggle: (index: number) => void;
  title: React.ReactNode;
  kicker: string;
}) {
  return (
    <section id={id} className="studio-section studio-split">
      <div>
        <div className="kicker">{kicker}</div>
        <h2>{title}</h2>
      </div>
      <div>
        {items.map(([name, copy], i) => {
          const key = id + "-" + (i + 1);
          return (
            <div
              className="service"
              id={key}
              key={name}
              onTransitionEnd={(e) => {
                if (e.propertyName === "grid-template-rows") refreshScroll();
              }}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={active === i}
                  aria-controls={key + "-details"}
                  onClick={() => toggle(active === i ? -1 : i)}
                >
                  <small aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </small>
                  {name}
                  <Plus strokeWidth={1.4} />
                </button>
              </h3>
              <div id={key + "-details"} aria-hidden={active !== i}>
                <p>{copy}</p>
              </div>
            </div>
          );
        })}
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
    return onInteraction(({ gsap, ScrollTrigger }) => {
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
    });
  }, []);
  return (
    <section
      id="process"
      className="studio-section studio-split process"
      ref={ref}
    >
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

function Pricing({ onChoose }: { onChoose: (plan: string) => void }) {
  const details = Object.entries(policies).filter(([, value]) => value);
  return (
    <section id="pricing" className="studio-section pricing">
      <div className="kicker">03 / Pricing</div>
      <div className="section-heading">
        <h2>
          Project <em>pricing.</em>
        </h2>
        <p>
          Each package lists its inclusions. If you need a feature from another
          package, we’ll confirm it in your quote.
        </p>
      </div>
      {pricing.map((tier, i) => (
        <div className="price-line" key={tier.name}>
          <div className="tier-name">
            <h3>
              <small>0{i + 1}</small>
              {tier.name}
            </h3>
            {tier.name === "Business" && (
              <span className="recommended">Recommended</span>
            )}
            <p>{tier.summary}</p>
          </div>
          <ul>
            {[...tier.inherits, ...tier.includes].map((feature) => (
              <li key={feature}>
                {feature}
                {tier.inherits.includes(feature) &&
                  " (also included in a lower package)"}
              </li>
            ))}
          </ul>
          <div className="tier-cost">
            {rupees(tier.amount)}
            <small>onwards</small>
          </div>
          <a href="#contact" onClickCapture={() => onChoose(tier.name)}>
            Choose {tier.name} <ArrowUpRight size={16} />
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
      {details.length > 0 && (
        <dl className="terms">
          {details.map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
function Footer({
  year,
  openService,
}: {
  year: number;
  openService: (index: number) => void;
}) {
  const [currentYear, setYear] = useState(year);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="studio-footer">
      <div className="footer-main">
        <div>
          <Signature />
          <p>
            Independent web design and development for small businesses in
            Hyderabad and across India.
          </p>
        </div>
        <nav aria-label="Quick links">
          <strong>Studio</strong>
          {[
            "Work",
            "Services",
            "Pricing",
            "Process",
            "About",
            "FAQ",
            "Contact",
          ].map((label) => (
            <a key={label} href={"#" + label.toLowerCase()}>
              {label}
            </a>
          ))}
        </nav>
        <nav aria-label="Services">
          <strong>Services</strong>
          {services.map(([name], i) => (
            <a
              href={"#services-" + (i + 1)}
              key={name}
              onClick={() => openService(i)}
            >
              {name}
            </a>
          ))}
        </nav>
        <div>
          <strong>Contact</strong>
          <Direct />
        </div>
      </div>
      <div className="footer-end">
        <div>© {currentYear} Steeep Studio</div>
        {owner.privacy && <a href={owner.privacy}>Privacy Policy</a>}
        {owner.terms && <a href={owner.terms}>Terms</a>}
        <Consent />
        <a className="flex items-center gap-2" href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

export function Body({
  canSend,
  year,
  founder,
  children,
}: {
  canSend: boolean;
  year: number;
  founder: React.ReactNode;
  children: React.ReactNode;
}) {
  const [plan, setPlan] = useState("");
  const [service, showService] = useState(-1);
  const [question, showQuestion] = useState(-1);
  function choose(name: string) {
    setPlan(name);
    if (name) track("package_select", { package_name: name });
  }
  return (
    <>
      <Work />
      <Accordion
        items={services}
        kicker="02 / Services"
        id="services"
        title={
          <>
            What we <em>do.</em>
          </>
        }
        active={service}
        toggle={showService}
      />
      <Pricing onChoose={choose} />
      <Process />
      <section id="about" className="studio-section studio-split about">
        <div>
          <div className="kicker">05 / About</div>
          <h2>
            Steeep <em>Studio.</em>
          </h2>
        </div>
        <div>
          <p>{intro}</p>
          <p>
            Can someone read your menu in bright sunlight? Can they book a
            weekend appointment without calling? Those questions guide how we
            design, write and build each page.
          </p>
          <a className="text-link" href="#contact">
            Work with us <ArrowUpRight size={17} />
          </a>
          {founder}
        </div>
      </section>
      {children}
      <Accordion
        items={questions}
        id="faq"
        kicker="06 / FAQ"
        title={
          <>
            Common <em>questions.</em>
          </>
        }
        active={question}
        toggle={showQuestion}
      />
      <Contact plan={plan} choose={choose} canSend={canSend} />
      <Footer year={year} openService={showService} />
    </>
  );
}
