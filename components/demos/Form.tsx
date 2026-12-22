"use client";
import { useState } from "react";
import { Photo } from "../Photo";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Simulation, Filters, type Preview } from "./Tools";
const weeks = [
  ["Mon", "Lower body", "HIIT"],
  ["Tue", "Core & carry", "Mobility"],
  ["Wed", "Strength", "Intervals"],
  ["Thu", "Mobility", "Box fit"],
  ["Fri", "HIIT", "Upper body"],
  ["Sat", "Barbell basics", "Open gym"],
  ["Sun", "Recovery", "Mobility"],
];
const plans = [
  ["Open gym", "1,499", "Unlimited floor access"],
  ["Group", "2,499", "Gym + guided group sessions"],
  ["Personal", "6,499", "Group + 8 one-to-one sessions"],
];
const trial: Preview = {
  title: "Trial session",
  fields: [
    ["Training focus", ["Strength", "Conditioning", "Mobility"]],
    ["Arrival", ["7:00 am", "6:00 pm"]],
  ],
  date: "Trial date",
  action: "Preview trial booking",
};
export default function Form({ fontClass }: { fontClass: string }) {
  const [day, setDay] = useState("Mon");
  const [preview, set] = useState<Preview>();
  const [bmi, result] = useState("");
  const [, am, pm] = weeks.find((w) => w[0] === day)!;
  return (
    <main className={"demo athletics " + fontClass}>
      <header>
        <strong>
          FORM <i>ATHLETICS</i>
        </strong>
        <nav>
          <a href="#sessions">Schedule</a>
          <a href="#plans">Membership</a>
          <a href="#bmi">BMI</a>
        </nav>
        <button type="button" className="action" onClick={() => set(trial)}>
          Book a trial <ArrowUpRight size={18} />
        </button>
      </header>
      <section className="sprint">
        <Photo
          name="form0"
          eager
          alt="An athlete accelerating out of a sprint start"
        />
        <div>
          <small>Strength + conditioning &nbsp; / &nbsp; Hitech City</small>
          <h1>
            Built
            <br />
            to <i>move.</i>
          </h1>
          <a href="#sessions">
            Find your session <ArrowDownRight />
          </a>
        </div>
      </section>
      <section id="sessions">
        <h2>
          Weekly <span>line-up</span>
        </h2>
        <Filters
          items={weeks.map((w) => w[0])}
          active={day}
          select={setDay}
          label="Day of week"
        />
        <div key={day} aria-live="polite">
          {[am, pm].map((v, i) => (
            <div key={v} className="class-row">
              <small>{i === 0 ? "07:00 AM" : "06:00 PM"}</small>
              <h3>{v}</h3>
              <p>45 MIN &nbsp; / &nbsp; {i === 0 ? "ARJUN" : "TARA"}</p>
              <button
                type="button"
                aria-label={"Try " + v}
                onClick={() =>
                  set({
                    title: "Class trial",
                    intro:
                      day + " · " + v + " · " + (i === 0 ? "7 am" : "6 pm"),
                    fields: [["Week", ["Next week", "In two weeks"]]],
                    action: "Preview class booking",
                  })
                }
              >
                <ArrowUpRight size={30} />
              </button>
            </div>
          ))}
        </div>
      </section>
      <section className="trainers">
        {[
          [
            "Arjun Rao",
            "Strength coach",
            "From the first squat to a full barbell routine, Arjun breaks each lift down into manageable sets.",
          ],
          [
            "Tara Singh",
            "Conditioning coach",
            "Tara pairs intervals with mobility work to help you get ready for your next run.",
          ],
        ].map(([n, r, b], i) => (
          <article key={n}>
            <Photo name={"form" + (i + 1)} alt={n} />
            <div>
              <small>{r}</small>
              <h3>{n}</h3>
              <p>{b}</p>
            </div>
          </article>
        ))}
      </section>
      <section id="plans">
        <h2>Memberships</h2>
        {plans.map(([plan, price, desc]) => (
          <button
            type="button"
            key={plan}
            onClick={() =>
              set({ ...trial, intro: plan + " · ₹" + price + " / month" })
            }
          >
            <strong>{plan}</strong>
            <span>{desc}</span>
            <b>₹{price} / mo</b>
            <ArrowUpRight />
          </button>
        ))}
        <small>Pick a plan to try a session.</small>
      </section>
      <section id="bmi">
        <Photo name="form3" alt="The free weights floor" />
        <form
          onChange={() => result("")}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            result(
              (
                Number(data.get("weight")) /
                (Number(data.get("height")) / 100) ** 2
              ).toFixed(1),
            );
          }}
        >
          <h2>BMI calculator</h2>
          <p>Adult body mass index · Calculated on this device only.</p>
          <label>
            Height (cm)
            <input
              autoComplete="off"
              name="height"
              type="number"
              inputMode="decimal"
              step=".1"
              min="60"
              max="275"
              required
            />
          </label>
          <label>
            Weight (kg)
            <input
              autoComplete="off"
              name="weight"
              type="number"
              inputMode="decimal"
              step=".1"
              min="15"
              max="650"
              required
            />
          </label>
          <button type="submit" className="action">
            Calculate
          </button>
          <output aria-live="polite">{bmi && "BMI " + bmi + " kg/m²"}</output>
        </form>
      </section>
      {preview && <Simulation config={preview} close={() => set(undefined)} />}
    </main>
  );
}
