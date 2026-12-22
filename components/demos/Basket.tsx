"use client";
import { useState, useEffect } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { rupees } from "@/config/studio";
import { Dialog } from "../Dialog";
import { Photo } from "../Photo";
import { Simulation, type Preview } from "./Tools";

type Line = {
  name: string;
  image: string;
  option: string;
  amount: number;
  qty: number;
};
export function useSession<T>(key: string, initial: T) {
  const [value, set] = useState(initial);
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(key);
      if (saved) set(JSON.parse(saved));
    } catch {
      /* Storage is optional in private browsing. */
    }
  }, [key]);
  function save(v: T) {
    set(v);
    try {
      sessionStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }
  return [value, save] as const;
}

export function useBasket(key: string) {
  const [lines, save] = useSession<Line[]>(key, []);
  const [state, open] = useState<"bag" | "checkout" | "closed">("closed");
  function change(index: number, qty: number) {
    save(
      lines
        .map((l, i) => (i === index ? { ...l, qty } : l))
        .filter((l) => l.qty > 0),
    );
  }
  function add(line: Omit<Line, "qty">) {
    const i = lines.findIndex(
      (l) => l.name === line.name && l.option === line.option,
    );
    if (i < 0) save([...lines, { ...line, qty: 1 }]);
    else change(i, lines[i].qty + 1);
    open("bag");
  }
  return {
    lines,
    add,
    change,
    count: lines.reduce((s, l) => s + l.qty, 0),
    state,
    open,
  };
}

export function Basket({
  bag,
  checkout,
}: {
  bag: ReturnType<typeof useBasket>;
  checkout: Preview;
}) {
  const { open, state, lines, change } = bag;
  if (state === "closed") return null;
  const total = rupees(lines.reduce((s, l) => s + l.qty * l.amount, 0));
  const summary =
    lines.map((l) => l.qty + " × " + l.name + " / " + l.option).join("\n") +
    "\nTotal " +
    total;
  if (state === "checkout")
    return (
      <Simulation
        config={{ ...checkout, intro: summary }}
        close={() => open("closed")}
      />
    );
  return (
    <Dialog title="Your bag" onClose={() => open("closed")}>
      {lines.length ? (
        <>
          {lines.map((l, i) => (
            <div className="bag-line" key={l.name + l.option}>
              <Photo name={l.image} sizes="75px" />
              <div>
                <strong>{l.name}</strong>
                <p>{l.option}</p>
                <div className="flex items-center">
                  <button
                    type="button"
                    aria-label={"Decrease " + l.name}
                    onClick={() => change(i, l.qty - 1)}
                  >
                    <Minus size={15} />
                  </button>
                  {l.qty}
                  <button
                    type="button"
                    aria-label={"Increase " + l.name}
                    onClick={() => change(i, l.qty + 1)}
                  >
                    <Plus size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label={"Remove " + l.name}
                    onClick={() => change(i, 0)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              <span>{rupees(l.qty * l.amount)}</span>
            </div>
          ))}
          <div
            className="my-6 flex justify-between font-medium"
            aria-live="polite"
          >
            Subtotal <span>{total}</span>
          </div>
          <button
            type="button"
            className="action"
            onClick={() => open("checkout")}
          >
            {checkout.title}
          </button>
        </>
      ) : (
        <p>Your bag is empty.</p>
      )}
      <button
        type="button"
        className="block mt-5 underline py-2"
        onClick={() => open("closed")}
      >
        Continue shopping
      </button>
    </Dialog>
  );
}
