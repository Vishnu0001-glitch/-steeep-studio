"use client";
import { onInteraction } from "../onInteraction";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Monitor, Smartphone, Plus, Minus } from "lucide-react";
import { projects, demoPath, type Project } from "@/config/projects";
import { Photo } from "../Photo";
import { Dialog } from "../Dialog";
import { track } from "../Analytics";
import { selectReference } from "./Reference";

function Cover({ item, first }: { item: Project; first: boolean }) {
  const [visible, set] = useState(first);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (visible || !ref.current) return;
    if (!("IntersectionObserver" in window)) {
      set(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          set(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);
  const image = (
    <Photo
      name={item.cover}
      alt={item.name + " " + item.kind.toLowerCase() + " concept"}
      sizes="(max-width:800px) 90vw, 46vw"
    />
  );
  return (
    <div ref={ref} data-parallax>
      {visible ? image : <noscript>{image}</noscript>}
    </div>
  );
}

export function Work() {
  const [expanded, setExpanded] = useState(false);
  const [preview, open] = useState<Project>();
  const [phone, setPhone] = useState(false);
  const visible = expanded ? projects.length : 4;
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    return onInteraction(({ gsap, ScrollTrigger }) => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion:no-preference)", () => {
        Array.from(
          section.current?.querySelectorAll<HTMLElement>("[data-parallax]") ??
            [],
        )
          .slice(0, visible)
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
      ScrollTrigger.refresh();
      return () => media.revert();
    });
  }, [visible]);
  return (
    <section id="work" ref={section} className="studio-section work">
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
      <div className="collection" id="portfolio-list">
        {projects.slice(0, visible).map((item, i) => (
          <article className={"project item" + i} key={item.slug}>
            <Link className="work-link" href={demoPath(item)} prefetch={false}>
              <span className="sr-only">View {item.name} live demo</span>
              <div className="work-image" aria-hidden="true" data-preview>
                <Cover item={item} first={i === 0} />
                <span className="work-brand">{item.name}</span>
                <small>
                  0{i + 1} &nbsp; / &nbsp; {item.kind} concept
                </small>
              </div>
              <div className="work-info" aria-hidden="true">
                <span>
                  {item.name}
                  <small>{item.features}</small>
                </span>
                <span>
                  Live demo <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
            <div className="work-actions">
              <button
                type="button"
                onClick={() => {
                  setPhone(matchMedia("(max-width: 700px)").matches);
                  open(item);
                }}
                aria-label={"Preview " + item.name}
              >
                <Monitor size={16} />
                <Smartphone size={14} /> Preview
              </button>
              <a
                href="#contact"
                onClickCapture={() => {
                  selectReference(item.slug);
                  track("similar_website", { project: item.slug });
                }}
              >
                Get a Similar Website <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <button
        type="button"
        className="pill more-work"
        aria-expanded={expanded}
        aria-controls="portfolio-list"
        onClick={(e) => {
          const button = e.currentTarget;
          setExpanded(!expanded);
          if (expanded)
            requestAnimationFrame(() =>
              button.scrollIntoView({ block: "center" }),
            );
        }}
      >
        {expanded ? (
          <>
            Show Less <Minus size={17} />
          </>
        ) : (
          <>
            View All Projects <Plus size={17} />
          </>
        )}
      </button>
      {preview && (
        <Dialog
          title={preview.name + " · Concept"}
          onClose={() => open(undefined)}
        >
          <div className="preview-tabs">
            <button
              type="button"
              aria-pressed={!phone}
              onClick={() => setPhone(false)}
            >
              <Monitor size={17} />
              Desktop
            </button>
            <button
              type="button"
              aria-pressed={phone}
              onClick={() => setPhone(true)}
            >
              <Smartphone size={17} />
              Mobile
            </button>
            <Link href={demoPath(preview)}>Live demo ↗</Link>
          </div>
          <img
            className="site-preview"
            src={
              "/previews/" + preview.slug + (phone ? "-phone" : "") + ".webp"
            }
            alt={preview.name + (phone ? " on mobile" : " on desktop")}
            width={phone ? 390 : 1340}
            height={phone ? 820 : 850}
          />
        </Dialog>
      )}
    </section>
  );
}
