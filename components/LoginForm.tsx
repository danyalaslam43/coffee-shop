"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    const { error } = await supabase!.auth.signInWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    if (error) setError(error.message);
    setBusy(false);
  }

  return (
    <form onSubmit={signIn} className="max-w-sm space-y-4 rounded-3xl border border-sand bg-white/60 p-8">
      <label className="block text-sm font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" className="field mt-1" />
      </label>
      <label className="block text-sm font-medium">
        Password
        <input name="password" type="password" required autoComplete="current-password" className="field mt-1" />
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button className="btn btn-dark w-full" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
