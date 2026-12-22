"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Dialog } from "../Dialog";
import { Photo } from "../Photo";

type Field = [string, readonly string[]];
export type Preview = {
  title: string;
  intro?: string;
  fields?: Field[];
  date?: string;
  action?: string;
  summary?: string;
};

function nextDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function Simulation({
  config,
  close,
}: {
  config: Preview;
  close: () => void;
}) {
  const [receipt, setReceipt] = useState<string[]>();
  return (
    <Dialog title={receipt ? "Preview complete" : config.title} onClose={close}>
      {receipt ? (
        <div role="status" className="receipt">
          <Check size={36} />
          <strong>{config.title}</strong>
          {receipt.map((s) => (
            <p key={s}>{s}</p>
          ))}
          <p>This was a simulation. Nothing was sent, booked or charged.</p>
          <button type="button" className="action" onClick={close}>
            Done
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const entries = Array.from(
              new FormData(e.currentTarget),
              ([label, value]) => label + " · " + value,
            );
            setReceipt(
              [config.summary || config.intro || "", ...entries].filter(
                Boolean,
              ),
            );
          }}
        >
          {config.intro && <p className="preview-intro">{config.intro}</p>}
          {config.fields?.map(([label, values]) => (
            <label key={label}>
              {label}
              <select name={label} required>
                {values.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          ))}
          {config.date && (
            <label>
              {config.date}
              <input
                name={config.date}
                type="date"
                required
                min={nextDate()}
                defaultValue={nextDate()}
              />
            </label>
          )}
          <small className="demo-note">
            Concept preview only. No personal details, messages or payments.
          </small>
          <button className="action" type="submit">
            {config.action || "Preview enquiry"}
          </button>
        </form>
      )}
    </Dialog>
  );
}

export function Filters({
  items,
  active,
  select,
  label = "Categories",
}: {
  items: readonly string[];
  active: string;
  select: (v: string) => void;
  label?: string;
}) {
  return (
    <fieldset aria-label={label} className="filters">
      {items.map((f) => (
        <button
          type="button"
          key={f}
          aria-pressed={active === f}
          onClick={() => select(f)}
        >
          {f}
        </button>
      ))}
    </fieldset>
  );
}

export function Gallery({
  images,
  initial = 0,
}: {
  images: string[][];
  initial?: number;
}) {
  const [i, set] = useState(initial);
  const [name, alt] = images[i];
  function move(delta: number) {
    set((i + delta + images.length) % images.length);
  }
  return (
    <figure
      className="photo-slider"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <Photo name={name} key={name} alt={alt} />
      <figcaption>
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {i + 1} / {images.length} &nbsp; {alt}
        </span>
        <button type="button" aria-label="Next photo" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </figcaption>
    </figure>
  );
}
