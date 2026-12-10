"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { CATEGORIES, formatPrice, type MenuItem } from "@/lib/menu";
import { supabase } from "@/lib/supabase";

// Row Level Security silently skips rows you may not change, so an empty result means "refused".
const DENIED = "Nothing was changed. Is your account listed in the admins table? (See the README.)";

export default function MenuManager() {
  const [items, setItems] = useState<MenuItem[] | null>(null);
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const db = supabase!;

  // READ
  const load = useCallback(async () => {
    const { data, error } = await supabase!.from("menu_items").select("*").order("category").order("name");
    if (error) return setError(error.message);
    setItems(data as MenuItem[]);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function resetForm() {
    setEditing(null);
    setFormKey((key) => key + 1);
  }

  async function run(action: () => PromiseLike<{ data: unknown[] | null; error: { message: string } | null }>) {
    setBusy(true);
    setError("");
    const { data, error } = await action();
    const failure = error?.message ?? (data?.length ? "" : DENIED);
    if (failure) setError(failure);
    else await load();
    setBusy(false);
    return !failure;
  }

  // CREATE and UPDATE
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = {
      name: String(form.get("name")).trim(),
      description: String(form.get("description")).trim(),
      category: String(form.get("category")),
      price: Number(form.get("price")),
      available: form.get("available") === "on",
    };
    const saved = await run(() =>
      editing
        ? db.from("menu_items").update(values).eq("id", editing.id).select()
        : db.from("menu_items").insert(values).select(),
    );
    if (saved) resetForm();
  }

  // DELETE
  async function remove(item: MenuItem) {
    if (!window.confirm(`Delete "${item.name}" from the menu?`)) return;
    const removed = await run(() => db.from("menu_items").delete().eq("id", item.id).select());
    if (removed && editing?.id === item.id) resetForm();
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[320px_1fr]">
      <form
        key={editing?.id ?? `new-${formKey}`}
        onSubmit={save}
        className="space-y-4 rounded-3xl border border-sand bg-white/60 p-6"
      >
        <h2 className="font-display text-2xl">{editing ? "Edit item" : "Add item"}</h2>
        <label className="block text-sm font-medium">
          Name
          <input name="name" required maxLength={80} pattern=".*\S.*" defaultValue={editing?.name} className="field mt-1" />
        </label>
        <label className="block text-sm font-medium">
          Description
          <textarea name="description" maxLength={300} rows={3} defaultValue={editing?.description} className="field mt-1" />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-medium">
            Category
            <select name="category" defaultValue={editing?.category ?? CATEGORIES[0]} className="field mt-1">
              {CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Price
            <input name="price" type="number" required min={0} max={999999} step="0.01" defaultValue={editing?.price} className="field mt-1" />
          </label>
        </div>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input name="available" type="checkbox" defaultChecked={editing?.available ?? true} className="accent-clay" />
          Available today
        </label>
        <div className="flex gap-2">
          <button className="btn btn-dark flex-1" disabled={busy}>
            {busy ? "Saving…" : editing ? "Save changes" : "Add to menu"}
          </button>
          {editing && (
            <button type="button" onClick={resetForm} className="btn border border-sand">Cancel</button>
          )}
        </div>
      </form>

      <section className="min-w-0">
        {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
        {items === null ? (
          !error && <p role="status">Loading menu…</p>
        ) : items.length === 0 ? (
          <p>The menu is empty. Add your first item.</p>
        ) : (
          <ul className="divide-y divide-sand rounded-3xl border border-sand bg-white/60">
            {items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                <div className="min-w-0">
                  <p className="break-words font-semibold">{item.name}</p>
                  <p className="text-sm text-moss">
                    {item.category} · {formatPrice(item.price)}
                    {!item.available && " · Sold out"}
                  </p>
                </div>
                <div className="flex gap-4 text-sm font-medium">
                  <button className="cursor-pointer hover:text-clay" onClick={() => setEditing(item)} aria-label={`Edit ${item.name}`}>
                    Edit
                  </button>
                  <button className="cursor-pointer text-red-700 hover:underline disabled:opacity-50" disabled={busy} onClick={() => remove(item)} aria-label={`Delete ${item.name}`}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
