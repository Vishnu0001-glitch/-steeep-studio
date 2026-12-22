"use client";
import { useState } from "react";
import { Photo } from "../Photo";
import { Simulation, Filters, Preview } from "./Tools";
const courses = [
  ["Starters", "Angara paneer", "Smoked curd, mint, Kashmiri chilli", 425, 1],
  [
    "Starters",
    "Shikampuri kebab",
    "Minced lamb, hung curd, black cardamom",
    590,
  ],
  [
    "Mains",
    "Hyderabadi dum biryani",
    "Saffron rice, slow-cooked chicken, salan",
    720,
    0,
  ],
  ["Mains", "Bagara baingan", "Baby aubergines, peanut, tamarind", 465],
  [
    "Mains",
    "Dal Saffron",
    "Black lentils simmered overnight, white butter",
    380,
  ],
  ["Desserts", "Pista kulfi", "Rose petals, pistachio, saffron milk", 310, 2],
  ["Desserts", "Double ka meetha", "Brioche, rabri, toasted almonds", 340],
] as const;
const table: Preview = {
  title: "A table at Saffron House",
  fields: [
    [
      "Party size",
      ["2 guests", "1 guest", "3 guests", "4 guests", "5 guests", "6 guests"],
    ],
    [
      "Service",
      [
        "Lunch · 12:30 pm",
        "Lunch · 2:00 pm",
        "Dinner · 7:30 pm",
        "Dinner · 9:00 pm",
      ],
    ],
  ],
  date: "Dining date",
  action: "Preview reservation",
};
export default function Saffron({ fontClass }: { fontClass: string }) {
  const [course, select] = useState("Signatures");
  const [modal, set] = useState<Preview>();
  return (
    <main className={"demo saffron " + fontClass}>
      <header>
        <a href="#dishes">Menu</a>
        <span>Saffron House</span>
        <a href="#private">Private dining</a>
      </header>
      <section className="banquet">
        <div>
          <span>✧</span>
          <small>Hyderabad &nbsp; · &nbsp; Banjara Hills</small>
          <h1>
            An evening
            <br />
            <i>in the Deccan.</i>
          </h1>
          <p>
            Hand-ground spices, slow fires and recipes
            <br />
            from the kitchens of Hyderabad.
          </p>
          <button type="button" className="action" onClick={() => set(table)}>
            Reserve a table
          </button>
        </div>
        <figure>
          <Photo
            eager
            name="house0"
            alt="Chicken dum biryani in a copper handi"
          />
        </figure>
      </section>
      <section id="dishes">
        <small>From our kitchen</small>
        <h2>The menu</h2>
        <Filters
          items={["Signatures", "Starters", "Mains", "Desserts"]}
          active={course}
          select={select}
        />
        <div className={course === "Signatures" ? "signatures" : "course-list"}>
          {courses
            .filter(([c, , , , pic]) =>
              course === "Signatures" ? pic !== undefined : c === course,
            )
            .map(([, name, note, cost, pic]) => (
              <article key={name}>
                {course === "Signatures" && (
                  <Photo
                    name={"house" + pic}
                    alt={name}
                    sizes="(max-width:700px) 90vw,30vw"
                  />
                )}
                <h3>{name}</h3>
                <p>{note}</p>
                <b>₹{cost}</b>
              </article>
            ))}
        </div>
      </section>
      <section id="private">
        <Photo name="house3" alt="Our private dining room" />
        <div>
          <small>Gather around</small>
          <h2>Private dining</h2>
          <p>
            Share a family feast or host an intimate evening in our candlelit
            dining room. Choose a set menu for 8 to 20 guests.
          </p>
          <button
            type="button"
            className="action"
            onClick={() =>
              set({
                title: "Private dining enquiry",
                fields: [
                  [
                    "Occasion",
                    [
                      "Family celebration",
                      "Business dinner",
                      "Anniversary",
                      "Other event",
                    ],
                  ],
                  ["Guests", ["8–12", "13–16", "17–20"]],
                  [
                    "Menu",
                    ["House feast", "Vegetarian feast", "Bespoke tasting"],
                  ],
                ],
                date: "Event date",
                action: "Preview event enquiry",
              })
            }
          >
            Enquire about an event
          </button>
        </div>
      </section>
      {modal && <Simulation config={modal} close={() => set(undefined)} />}
    </main>
  );
}
