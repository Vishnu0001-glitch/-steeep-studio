"use client";
import { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, ArrowDown } from "lucide-react";
import { garments, shop } from "@/config/stillform";
import { rupees } from "@/config/studio";
import { Photo } from "../Photo";
import { Dialog } from "../Dialog";
import { Basket, useBasket, useSession } from "./Basket";

export default function Still({ item }: { item?: number }) {
  const [size, choose] = useState(item === 3 ? "One size" : "");
  const bag = useBasket("still-bag");
  const [saved, save] = useSession<number[]>("still-wishlist", []);
  const [wish, view] = useState(false);
  function favourite(i: number) {
    return (
      <button
        type="button"
        aria-label={"Wishlist " + garments[i].name}
        aria-pressed={saved.includes(i)}
        className="save"
        onClick={() =>
          save(
            saved.includes(i) ? saved.filter((id) => id !== i) : [...saved, i],
          )
        }
      >
        <Heart
          size={19}
          strokeWidth={1.5}
          fill={saved.includes(i) ? "currentColor" : "none"}
        />
      </button>
    );
  }
  function tile(i: number) {
    const g = garments[i];
    return (
      <article key={g.slug}>
        <Link href={shop + "/" + g.slug} onClick={() => view(false)}>
          <div>
            <Photo
              name={"still" + i}
              alt={g.colour + " " + g.name}
              sizes="(max-width:800px) 50vw,25vw"
            />
          </div>
          <span>
            {g.name} <b>{rupees(g.price)}</b>
          </span>
          <small>{g.colour}</small>
        </Link>
        {favourite(i)}
      </article>
    );
  }
  const g = item === undefined ? null : garments[item];
  return (
    <main className="demo still">
      <header>
        <Link href={shop}>STILLFORM</Link>
        <Link href={shop + "#shop"}>Collection</Link>
        <button
          type="button"
          aria-label={"View wishlist " + saved.length}
          onClick={() => view(true)}
        >
          <Heart size={18} /> {saved.length}
        </button>
        <button
          type="button"
          aria-label={"Open bag " + bag.count}
          onClick={() => bag.open("bag")}
        >
          <ShoppingBag size={18} /> {bag.count}
        </button>
      </header>
      {g && item !== undefined ? (
        <section className="garment">
          <Photo name={"still" + item} eager alt={g.name} />
          <div>
            <Link href={shop + "#shop"}>← All pieces</Link>
            <h1>{g.name}</h1>
            <p>
              {g.colour} &nbsp; / &nbsp; {rupees(g.price)}
            </p>
            <p>{g.description}</p>
            <fieldset>
              <legend>Select size</legend>
              {(item === 3 ? ["One size"] : ["XS", "S", "M", "L", "XL"]).map(
                (s) => (
                  <button
                    type="button"
                    key={s}
                    aria-pressed={s === size}
                    onClick={() => choose(s)}
                  >
                    {s}
                  </button>
                ),
              )}
            </fieldset>
            <div className="flex gap-3 my-7">
              <button
                type="button"
                className="action flex-1"
                disabled={!size}
                onClick={() =>
                  bag.add({
                    name: g.name,
                    image: "still" + item,
                    amount: g.price,
                    option: g.colour + " · " + size,
                  })
                }
              >
                Add to bag
              </button>
              {favourite(item)}
            </div>
            <details>
              <summary>Material &amp; care</summary>
              <p>
                {g.material}. {g.care}
              </p>
            </details>
          </div>
        </section>
      ) : (
        <section className="campaign">
          <Link href={shop + "/drift-shirt"}>
            <Photo name="still0" alt="View Drift shirt" eager />
          </Link>
          <Link href={shop + "/column-dress"}>
            <Photo name="still1" alt="View Column dress" eager />
          </Link>
          <h1>STILLFORM</h1>
          <a href="#shop">
            Collection 01 — Ease <ArrowDown size={16} />
          </a>
        </section>
      )}
      <section id="shop">
        <h2>{g ? "Other pieces" : "All pieces (04)"}</h2>
        <div className="pieces">
          {garments.map((_, i) => i !== item && tile(i))}
        </div>
      </section>
      {wish && (
        <Dialog title="Wishlist" onClose={() => view(false)}>
          {saved.length ? (
            <div className="pieces">{saved.map(tile)}</div>
          ) : (
            <p>Use the heart on a piece to save it here.</p>
          )}
        </Dialog>
      )}
      <Basket
        bag={bag}
        checkout={{
          title: "Checkout preview",
          fields: [
            ["Delivery", ["Standard · Free", "Collect in store · Free"]],
            ["Payment preview", ["UPI", "Card", "Cash on delivery"]],
          ],
          action: "Simulate checkout",
        }}
      />
    </main>
  );
}
