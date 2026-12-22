"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Search, Navigation } from "lucide-react";
import { north, estates } from "@/config/northline";
import { Photo } from "../Photo";
import { Gallery, Simulation } from "./Tools";

function Listings() {
  const [search, query] = useState("");
  const [kind, filter] = useState("");
  const [price, cap] = useState("");
  const results = estates.filter(
    (e) =>
      (!kind || e.type === kind) &&
      (!price || e.price <= Number(price)) &&
      [e.area, e.name, e.type, "Hyderabad", e.beds + " BHK"]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  return (
    <>
      <section className="estate-cover">
        <div>
          <small>Residential collection &nbsp; / &nbsp; Hyderabad</small>
          <h1>
            Space to come
            <br /> <i>home to.</i>
          </h1>
          <a href="#listings" className="action">
            Explore homes <ArrowUpRight size={17} />
          </a>
        </div>
        <Link href={north + "/courtyard-house"}>
          <Photo name="north0" eager alt="View Courtyard House" />
          <span>
            01 &nbsp; / &nbsp; Courtyard House <ArrowUpRight size={18} />
          </span>
        </Link>
      </section>
      <section id="listings">
        <search className="property-search">
          <label>
            <Search size={18} />
            <input
              type="search"
              value={search}
              placeholder="Neighbourhood or property"
              aria-label="Search homes"
              onChange={(e) => query(e.target.value)}
            />
          </label>
          <select
            aria-label="Property type"
            value={kind}
            onChange={(e) => filter(e.target.value)}
          >
            <option value="">Property type</option>
            <option>Villa</option>
            <option>Apartment</option>
            <option>Penthouse</option>
          </select>
          <select
            aria-label="Budget"
            value={price}
            onChange={(e) => cap(e.target.value)}
          >
            <option value="">Any budget</option>
            {[3, 5, 6, 9].map((v) => (
              <option key={v} value={v}>
                Up to ₹{v} Cr
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              query("");
              filter("");
              cap("");
            }}
          >
            Reset
          </button>
        </search>
        <p aria-live="polite">
          {results.length
            ? results.length +
              (results.length === 1 ? " home" : " homes") +
              " in Hyderabad"
            : "No homes match these filters. Try a different area or budget."}
        </p>
        <div className="estate-list">
          {results.map((e) => (
            <Link key={e.slug} href={north + "/" + e.slug}>
              <div>
                <Photo name={"north" + estates.indexOf(e)} alt={e.name} />
              </div>
              <h2>
                {e.name} <ArrowUpRight />
              </h2>
              <p>
                {e.area} &nbsp; · &nbsp; {e.beds} BHK {e.type} &nbsp; · &nbsp;{" "}
                {e.size} sq ft
              </p>
              <b>₹{e.price} Cr</b>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
function Residence({ index }: { index: number }) {
  const [open, set] = useState(false);
  const e = estates[index];
  return (
    <div className="residence">
      <Link href={north + "#listings"}>← All homes</Link>
      <section>
        <Gallery
          images={[
            ["north" + index, e.name],
            ["rooms" + index, e.view],
          ]}
        />
        <div className="residence-copy">
          <small>{e.area}, Hyderabad</small>
          <h1>{e.name}</h1>
          <p>
            {e.type} &nbsp; / &nbsp; {e.beds} bedrooms &nbsp; / &nbsp; {e.size}{" "}
            sq ft
          </p>
          <p>{e.feature}</p>
          <strong>₹{e.price} Cr</strong>
          <button type="button" className="action" onClick={() => set(true)}>
            Request a site visit <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
      <section className="neighbourhood">
        <div>
          <small>Location preview</small>
          <h2>{e.area}</h2>
          <p>Nearby landmarks</p>
          <ul>
            {e.near.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className="schematic">
          <MapPin size={38} />
          <span>{e.name}</span>
          <Navigation size={20} />
          <small>Illustration · Not to scale</small>
        </div>
      </section>
      {open && (
        <Simulation
          config={{
            title: "Site visit",
            intro: e.name + " · " + e.area,
            date: "Visit date",
            fields: [
              ["Preferred slot", ["10:00 am", "1:30 pm", "4:00 pm"]],
              ["Visitors", ["2 people", "1 person", "3 people", "4 people"]],
            ],
          }}
          close={() => set(false)}
        />
      )}
    </div>
  );
}
export default function North({ item }: { item?: number }) {
  return (
    <main className="demo north">
      <header>
        <Link href={north}>
          <svg
            width="33"
            height="36"
            viewBox="0 0 33 36"
            stroke="currentColor"
            strokeWidth="2.5"
            fill="none"
            aria-hidden="true"
          >
            <path d="M2 34V3l22 29V2M9 34V2l22 30V2" />
          </svg>
          Northline Estates
        </Link>
        <Link href={north + "#listings"}>
          Properties <ArrowUpRight size={15} />
        </Link>
      </header>
      {item === undefined ? <Listings /> : <Residence index={item} />}
    </main>
  );
}
