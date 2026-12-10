"use client";

import { useEffect, useState } from "react";
import { CATEGORIES, formatPrice, SAMPLE_MENU, type Category, type MenuItem } from "@/lib/menu";
import { supabase } from "@/lib/supabase";

export default function MenuSection() {
  const [items, setItems] = useState<MenuItem[]>(supabase ? [] : SAMPLE_MENU);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(supabase ? "loading" : "ready");
  const [filter, setFilter] = useState<Category | "All">("All");

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from("menu_items")
      .select("*")
      .order("category")
      .order("name")
      .then(({ data, error }) => {
        if (error) return setStatus("error");
        setItems(data as MenuItem[]);
        setStatus("ready");
      });
  }, []);

  const visible = items.filter((item) => filter === "All" || item.category === filter);

  return (
    <section id="menu" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24">
      <p className="text-center font-hand text-3xl text-clay">The menu</p>
      <h2 className="mt-3 text-center font-display text-4xl sm:text-5xl">Poured fresh, all day</h2>

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {(["All", ...CATEGORIES] as const).map((category) => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-medium transition ${
              filter === category ? "border-forest bg-forest text-cream" : "border-sand hover:border-clay"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {status !== "ready" || visible.length === 0 ? (
        <p role="status" className="mt-12 text-center text-moss">
          {status === "loading"
            ? "Brewing the menu…"
            : status === "error"
              ? "We couldn’t load the menu. Please try again shortly."
              : "Nothing here yet."}
        </p>
      ) : (
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li
              key={item.id}
              className="rounded-3xl border border-sand bg-white/60 p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-moss/10"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="min-w-0 break-words font-display text-2xl">{item.name}</h3>
                <span className="font-semibold text-clay">{formatPrice(item.price)}</span>
              </div>
              <p className="mt-2 break-words text-sm leading-relaxed text-moss">{item.description}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-moss/70">
                {item.category}
                {!item.available && <span className="text-red-700"> · Sold out</span>}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
