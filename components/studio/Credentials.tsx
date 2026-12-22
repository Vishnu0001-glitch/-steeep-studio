import Image from "next/image";
import { caseStudies, founder, testimonials } from "@/config/studio";

// These server components publish only explicitly configured material.
export function Founder() {
  if (!founder.name || !founder.introduction) return null;
  return (
    <article className="founder">
      {founder.portrait && (
        <Image
          src={founder.portrait}
          width={400}
          height={480}
          alt={founder.name}
        />
      )}
      <h3>{founder.name}</h3>
      {founder.role && <strong>{founder.role}</strong>}
      <p>{founder.introduction}</p>
      {founder.skills && <p>{founder.skills}</p>}
      {founder.experience && <p>{founder.experience}</p>}
      <div className="direct">
        {founder.instagram && <a href={founder.instagram}>Instagram ↗</a>}
        {founder.linkedin && <a href={founder.linkedin}>LinkedIn ↗</a>}
      </div>
    </article>
  );
}
export function CaseStudies() {
  if (!caseStudies.length) return null;
  return (
    <section className="studio-section client-work" id="case-studies">
      <h2>
        Client <em>work.</em>
      </h2>
      {caseStudies.map((c) => (
        <article key={c.url}>
          <h3>{c.name}</h3>
          <p>{c.overview}</p>
          <div className="screens">
            <Image
              src={c.desktop}
              width={1280}
              height={800}
              alt={c.name + " desktop website"}
            />
            <Image
              src={c.mobile}
              width={390}
              height={820}
              alt={c.name + " mobile website"}
            />
          </div>
          <dl>
            {[
              ["Client requirements", c.requirements],
              ["Business challenge", c.challenges],
              ["Design solution", c.solution],
              ["Features", c.features.join(" · ")],
              ["Results", c.results.join(" · ")],
            ].map(
              ([label, value]) =>
                value && (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ),
            )}
          </dl>
          <a className="text-link" href={c.url}>
            Visit website ↗
          </a>
        </article>
      ))}
    </section>
  );
}
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="studio-section client-work" id="reviews">
      <h2>
        Client <em>reviews.</em>
      </h2>
      {testimonials.map((t) => (
        <figure key={t.business + t.client}>
          {t.portrait && (
            <Image src={t.portrait} alt={t.client} width={96} height={96} />
          )}
          <blockquote>{t.review}</blockquote>
          <figcaption>
            {t.client} · {t.business}
            {t.rating !== undefined && " · " + t.rating + "/5"}
          </figcaption>
          {t.projectUrl && (
            <a className="text-link" href={t.projectUrl}>
              View project ↗
            </a>
          )}
        </figure>
      ))}
    </section>
  );
}
