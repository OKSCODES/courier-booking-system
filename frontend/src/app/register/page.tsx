"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import { saveAuth } from "@/lib/auth";
import type { User } from "@/types";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await apiRequest<User>("/auth/register", {
        method: "POST",
        body: JSON.stringify(form),
      });
      saveAuth(res.data);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      <section>
        <p className="font-bold text-blue-600">Create account</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Start booking courier shipments today.</h1>
        <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
          Register as a customer, create a booking, and track approved shipments using the generated tracking number.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70 sm:p-8">
        <h2 className="text-2xl font-black">Register</h2>
        {error && <div className="mt-4 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div>}

        <label className="mt-6 block text-sm font-bold text-slate-700">Full Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-blue-500" placeholder="Your name" />

        <label className="mt-5 block text-sm font-bold text-slate-700">Email</label>
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" required className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-blue-500" placeholder="you@example.com" />

        <label className="mt-5 block text-sm font-bold text-slate-700">Password</label>
        <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} type="password" required minLength={6} className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-blue-500" placeholder="Minimum 6 characters" />

        <button disabled={loading} className="mt-7 w-full rounded-2xl bg-blue-600 px-5 py-3 font-black text-white hover:bg-blue-700 disabled:opacity-60">
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account? <Link href="/login" className="font-black text-blue-600">Login here</Link>
        </p>
      </form>
    </main>
  );
}
