"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import { saveAuth } from "@/lib/auth";
import type { User } from "@/types";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await apiRequest<User>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      saveAuth(res.data);
      router.push(res.data.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      <section>
        <p className="font-bold text-blue-600">Welcome back</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Login to manage your courier bookings.</h1>
        <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
          Customers can create bookings and view their dashboard. Admins can approve bookings and update shipment status.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70 sm:p-8">
        <h2 className="text-2xl font-black">Login</h2>
        {error && <div className="mt-4 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</div>}

        <label className="mt-6 block text-sm font-bold text-slate-700">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-blue-500" placeholder="admin@courier.com" />

        <label className="mt-5 block text-sm font-bold text-slate-700">Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required minLength={6} className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-blue-500" placeholder="••••••••" />

        <button disabled={loading} className="mt-7 w-full rounded-2xl bg-blue-600 px-5 py-3 font-black text-white hover:bg-blue-700 disabled:opacity-60">
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-5 text-center text-sm text-slate-600">
          No account? <Link href="/register" className="font-black text-blue-600">Register here</Link>
        </p>
      </form>
    </main>
  );
}
