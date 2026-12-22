"use client";
import { useState } from "react";
import { Photo } from "../Photo";
import { ShoppingBag, Plus, Flower2 } from "lucide-react";
import { Dialog } from "../Dialog";
import { rupees } from "@/config/studio";
import { Basket, useBasket } from "./Basket";
import { Filters } from "./Tools";
const treats = [
  {
    name: "Cherry on top",
    kind: "Cakes",
    price: 1450,
    note: "Vanilla, jam & buttercream",
  },
  {
    name: "Choc chunk cookies",
    kind: "Cookies",
    price: 390,
    note: "A box of four, with sea salt",
  },
  {
    name: "Butter croissant",
    kind: "Pastries",
    price: 190,
    note: "Hand-rolled, baked this morning",
  },
  {
    name: "Midnight berry",
    kind: "Cakes",
    price: 1650,
    note: "Dark chocolate & raspberry",
  },
];
export default function Bloom({ fontClass }: { fontClass: string }) {
  const [active, select] = useState("All");
  const [product, pick] = useState<(typeof treats)[number]>();
  const [size, resize] = useState("500 g");
  const [filling, fill] = useState("Classic");
  const bag = useBasket("bloom-bag");
  function custom(t: (typeof treats)[number]) {
    resize("500 g");
    fill("Classic");
    pick(t);
  }
  const amount =
    (product?.price ?? 0) * (size === "1 kg" ? 1.85 : 1) +
    (filling === "Classic" ? 0 : 180);
  return (
    <main className={"demo bloom " + fontClass}>
      <header>
        <a href="#treats">The bakery</a>
        <strong>Butter &amp; Bloom</strong>
        <button type="button" onClick={() => bag.open("bag")}>
          <ShoppingBag size={19} /> Bag ({bag.count})
        </button>
      </header>
      <section className="bloom-title">
        <Photo name="bloom1" alt="Sea salt chocolate cookies" />
        <div>
          <Flower2 size={44} />
          <h1>
            A little
            <br />
            slice of <i>joy.</i>
          </h1>
          <p>
            Small-batch bakes, made by hand
            <br /> in the heart of Hyderabad.
          </p>
          <button
            type="button"
            className="action"
            onClick={() => custom(treats[0])}
          >
            Build your cake
          </button>
        </div>
        <Photo name="bloom0" eager alt="A vintage cherry cake" />
      </section>
      <section id="treats">
        <h2>Fresh from the oven</h2>
        <Filters
          items={["All", "Cakes", "Cookies", "Pastries"]}
          active={active}
          select={select}
        />
        <div className="bakes">
          {treats.map((t, i) =>
            active !== "All" && active !== t.kind ? null : (
              <article key={t.name}>
                <Photo
                  name={"bloom" + i}
                  alt={t.name}
                  sizes="(max-width:720px) 45vw,25vw"
                />
                <h3>{t.name}</h3>
                <p>{t.note}</p>
                <strong>{rupees(t.price)}</strong>
                <button
                  type="button"
                  onClick={() =>
                    t.kind === "Cakes"
                      ? custom(t)
                      : bag.add({
                          name: t.name,
                          image: "bloom" + i,
                          option: t.note,
                          amount: t.price,
                        })
                  }
                >
                  {t.kind === "Cakes" ? "Customise" : "Add to bag"}{" "}
                  <Plus size={17} />
                </button>
              </article>
            ),
          )}
        </div>
      </section>
      {product && (
        <Dialog title={product.name} onClose={() => pick(undefined)}>
          <Photo
            className="cake-shot"
            name={"bloom" + treats.indexOf(product)}
            alt={product.name}
          />
          <label>
            Cake size
            <select value={size} onChange={(e) => resize(e.target.value)}>
              <option>500 g</option>
              <option>1 kg</option>
            </select>
          </label>
          <label>
            Filling
            <select value={filling} onChange={(e) => fill(e.target.value)}>
              <option>Classic</option>
              <option value="Hazelnut">Hazelnut praline (+₹180)</option>
              <option value="Strawberry">Strawberry compote (+₹180)</option>
            </select>
          </label>
          <button
            type="button"
            className="action"
            onClick={() => {
              bag.add({
                image: "bloom" + treats.indexOf(product),
                name: product.name,
                option: size + " / " + filling,
                amount: Math.round(amount),
              });
              pick(undefined);
            }}
          >
            Add to bag · {rupees(Math.round(amount))}
          </button>
        </Dialog>
      )}
      <Basket
        bag={bag}
        checkout={{
          title: "Order enquiry",
          date: "Pickup date",
          fields: [
            [
              "Pickup at Banjara Hills",
              ["11 am – 1 pm", "2 pm – 4 pm", "5 pm – 7 pm"],
            ],
          ],
          action: "Preview order",
        }}
      />
    </main>
  );
}
