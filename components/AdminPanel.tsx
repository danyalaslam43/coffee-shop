"use client";

import type { Session } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import LoginForm from "./LoginForm";
import MenuManager from "./MenuManager";

export default function AdminPanel() {
  // undefined = still checking, null = signed out
  const [session, setSession] = useState<Session | null | undefined>(undefined);

  useEffect(() => {
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!supabase) {
    return (
      <p className="rounded-2xl border border-sand bg-white p-6">
        Supabase isn’t connected yet. Copy <code>.env.example</code> to <code>.env.local</code>, add your project URL
        and key, then restart the dev server. See the README for the full steps.
      </p>
    );
  }
  if (session === undefined) return <p role="status">Loading…</p>;
  if (!session) return <LoginForm />;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-moss">Signed in as {session.user.email}</span>
        <button className="cursor-pointer underline hover:text-clay" onClick={() => supabase?.auth.signOut()}>
          Sign out
        </button>
      </div>
      <MenuManager />
    </>
  );
}
