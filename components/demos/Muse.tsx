"use client";
import { useState } from "react";
import { Photo } from "../Photo";
import { MoveHorizontal } from "lucide-react";
import { Simulation, type Preview } from "./Tools";
const rituals = [
  [
    "Cut & finish",
    "A consultation, tailored cut and soft blow-dry.",
    "60 min",
    "1,600",
  ],
  [
    "Balayage",
    "Hand-painted colour, toner and a gloss finish.",
    "180 min",
    "6,500",
  ],
  [
    "Gloss ritual",
    "A demi-permanent colour refresh with shine treatment.",
    "75 min",
    "2,300",
  ],
  [
    "Occasion styling",
    "Waves, braids or a sculpted updo for an evening out.",
    "60 min",
    "2,000",
  ],
];
const artists = ["Mira Das", "Leena Shah"];
const ordered = (items: string[], index: number) => [
  items[index],
  ...items.filter((_, i) => i !== index),
];
export default function Muse({ fontClass }: { fontClass: string }) {
  const [split, setSplit] = useState(45);
  const [preview, set] = useState<Preview>();
  function visit(service = 0, stylist = 0) {
    set({
      title: "Book an appointment",
      date: "Preferred date",
      fields: [
        [
          "Ritual",
          ordered(
            rituals.map(([s, , , p]) => s + " · ₹" + p),
            service,
          ),
        ],
        ["Stylist", ordered(artists, stylist)],
        ["Time", ["10:30 am", "1:00 pm", "4:00 pm"]],
      ],
      action: "Preview appointment",
    });
  }
  return (
    <main className={"demo muse " + fontClass}>
      <header>
        <a href="#rituals">Services</a>
        <span>
          MAISON <i>Muse</i>
        </span>
        <button type="button" onClick={() => visit()}>
          Book a visit
        </button>
      </header>
      <section className="muse-intro">
        <div>
          <small>Hair atelier / Jubilee Hills</small>
          <h1>
            Hair, in its
            <br />
            <i>element.</i>
          </h1>
          <p>
            Considered cuts and lived-in colour, tailored to your natural
            texture.
          </p>
          <button type="button" className="action" onClick={() => visit()}>
            Book an appointment
          </button>
        </div>
        <Photo
          name="muse0"
          eager
          alt="Sunlight on long flowing brunette hair"
        />
      </section>
      <section id="rituals">
        <h2>The rituals</h2>
        {rituals.map(([s, n, d, p], i) => (
          <button type="button" key={s} onClick={() => visit(i)}>
            <strong>{s}</strong>
            <span>{n}</span>
            <small>{d}</small>
            <span>₹{p} &nbsp;↗</span>
          </button>
        ))}
      </section>
      <section className="muse-change">
        <figure>
          <Photo name="muse3" alt="After a caramel balayage and blowout" />
          <Photo name="muse2" alt="Before the treatment" className="before" />
          <span style={{ left: split + "%" }}>
            <MoveHorizontal />
          </span>
          <input
            aria-label="Before and after"
            type="range"
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
          />
          <style>
            {".muse-change .before{clip-path:inset(0 " +
              (100 - split) +
              "% 0 0)}"}
          </style>
        </figure>
        <div>
          <small>Before &amp; after</small>
          <h2>
            Soft <i>caramel.</i>
          </h2>
          <p>
            Drag the line to see how fine ribbons of warm colour catch the
            light. Styled with a round brush and a little finishing oil.
          </p>
          <button type="button" className="action" onClick={() => visit(1, 1)}>
            Book balayage
          </button>
        </div>
      </section>
      <section className="artists">
        <Photo name="muse1" alt="Mira in the atelier" />
        <div>
          <h2>The stylists</h2>
          {artists.map((name, i) => (
            <article key={name}>
              <h3>{name}</h3>
              <p>
                {i === 0
                  ? "Creative director. Mira specialises in face-framing layers, curls and occasion hair."
                  : "Colourist. Leena works with brunettes, from subtle gloss to hand-painted highlights."}
              </p>
              <button type="button" onClick={() => visit(i, i)}>
                Book with {name.split(" ")[0]} ↗
              </button>
            </article>
          ))}
        </div>
      </section>
      {preview && <Simulation config={preview} close={() => set(undefined)} />}
    </main>
  );
}
