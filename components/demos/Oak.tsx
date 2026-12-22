"use client";
import { useState } from "react";
import { Photo } from "../Photo";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Simulation, Gallery, Filters, Preview } from "./Tools";
const menu = [
  ["Hot", "Flat white", "Double espresso, silky microfoam", 210],
  ["Hot", "Filter kaapi", "Chicory blend, hot milk, jaggery", 155],
  ["Hot", "Cortado", "Equal parts espresso and steamed milk", 185],
  ["Iced", "Orange cold brew", "Araku single origin, citrus peel", 240],
  ["Iced", "Iced brown sugar latte", "Raw cane syrup, espresso, oat milk", 265],
  ["Kitchen", "Avocado toast", "Sourdough, chilli oil, lime", 325],
  ["Kitchen", "Eggs on brioche", "Soft scramble, chives, cheddar", 285],
  ["Kitchen", "Butter croissant", "Served warm with orange marmalade", 175],
];
const reservation: Preview = {
  title: "Reserve a table",
  fields: [
    [
      "Guests",
      ["2 guests", "1 guest", "3 guests", "4 guests", "5 guests", "6 guests"],
    ],
    ["Time", ["9:00 am", "11:30 am", "2:00 pm", "4:30 pm", "7:00 pm"]],
    ["Seating", ["By the window", "Garden", "Inside"]],
  ],
  date: "Visit date",
  action: "Preview reservation",
};
const photos = [
  ["oak0", "Our corner in Jubilee Hills"],
  ["oak1", "Brown sugar latte"],
  ["oak2", "Avocado on sourdough"],
  ["oak3", "The morning espresso"],
];
export default function Oak() {
  const [category, filter] = useState("All");
  const [preview, set] = useState<Preview>();
  return (
    <main className="demo oak">
      <section className="oak-cover">
        <Photo eager name="coffee" alt="A barista pouring a rosetta" />
        <header>
          <span>
            Ember <i>&amp;</i> Oak
          </span>
          <nav>
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#visit">Visit</a>
          </nav>
          <button type="button" onClick={() => set(reservation)}>
            Reserve a table
          </button>
        </header>
        <div>
          <small>Specialty coffee · Hyderabad</small>
          <h1>
            Slow mornings.
            <br />
            <i>Good coffee.</i>
          </h1>
          <a className="action" href="#menu">
            View menu <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      <section id="menu">
        <aside>
          <small>01 / At the counter</small>
          <h2>
            Our <i>menu.</i>
          </h2>
          <Photo
            name={
              category === "Hot"
                ? "oak3"
                : category === "Kitchen"
                  ? "oak2"
                  : "oak1"
            }
            alt="From the café menu"
          />
        </aside>
        <div>
          <Filters
            active={category}
            select={filter}
            items={["All", "Hot", "Iced", "Kitchen"]}
          />
          {menu
            .filter((m) => category === "All" || m[0] === category)
            .map(([, name, desc, cost]) => (
              <div key={name} className="drink">
                <h3>
                  {name}
                  <span>₹{cost}</span>
                </h3>
                <p>{desc}</p>
              </div>
            ))}
        </div>
      </section>
      <section id="gallery">
        <Gallery images={photos} />
        <div id="visit">
          <small>02 / Come by</small>
          <h2>
            Stay <i>awhile.</i>
          </h2>
          <p>
            18, Road No. 45, Jubilee Hills
            <br />
            Hyderabad, Telangana
          </p>
          <p>
            Monday – Friday &nbsp; 8 am – 9 pm
            <br />
            Saturday – Sunday &nbsp; 8 am – 10 pm
          </p>
          <button
            type="button"
            className="action"
            onClick={() => set(reservation)}
          >
            Reserve a table
          </button>
          <button
            type="button"
            className="oak-chat"
            onClick={() =>
              set({
                title: "WhatsApp enquiry",
                intro: "Hello Ember & Oak, I’d like to ask about…",
                fields: [
                  [
                    "Topic",
                    [
                      "Pet-friendly seating",
                      "A group booking",
                      "Oat milk options",
                      "An accessible table",
                    ],
                  ],
                ],
                action: "Preview message",
              })
            }
          >
            <MessageCircle size={17} /> WhatsApp enquiry
          </button>
        </div>
      </section>
      {preview && <Simulation config={preview} close={() => set(undefined)} />}
    </main>
  );
}
