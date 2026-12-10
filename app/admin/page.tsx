import type { Metadata } from "next";
import Link from "next/link";
import AdminPanel from "@/components/AdminPanel";

export const metadata: Metadata = {
  title: "Menu manager | Ember & Oat",
  robots: { index: false },
};

export default function AdminPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-10">
      <Link href="/" className="text-sm text-moss hover:text-clay">← Back to site</Link>
      <h1 className="mb-8 mt-4 font-display text-4xl">Menu manager</h1>
      <AdminPanel />
    </main>
  );
}
