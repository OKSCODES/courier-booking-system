"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import type { Booking } from "@/types";

export default function NewBookingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    senderName: "",
    senderPhone: "",
    receiverName: "",
    receiverPhone: "",
    packageType: "Document",
    packageWeight: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(name: string, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!/^\d{10}$/.test(form.senderPhone) || !/^\d{10}$/.test(form.receiverPhone)) {
      setError("Sender and receiver phone numbers must be 10 digits.");
      return;
    }

    if (Number(form.packageWeight) <= 0) {
      setError("Package weight must be greater than 0.");
      return;
    }

    setLoading(true);
    try {
      await apiRequest<Booking>("/bookings", {
        method: "POST",
        body: JSON.stringify({ ...form, packageWeight: Number(form.packageWeight) }),
      });
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <p className="font-bold text-blue-600">New Courier Booking</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Create Booking</h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {error && <div className="mb-6 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">{error}</div>}

        <div className="grid gap-6 md:grid-cols-2">
          <Field label="Sender Name" value={form.senderName} onChange={(v) => update("senderName", v)} />
          <Field label="Sender Phone" value={form.senderPhone} onChange={(v) => update("senderPhone", v)} placeholder="10 digit number" />
          <Field label="Receiver Name" value={form.receiverName} onChange={(v) => update("receiverName", v)} />
          <Field label="Receiver Phone" value={form.receiverPhone} onChange={(v) => update("receiverPhone", v)} placeholder="10 digit number" />

          <label className="block">
            <span className="text-sm font-bold text-slate-700">Package Type</span>
            <select value={form.packageType} onChange={(e) => update("packageType", e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-blue-500">
              <option>Document</option>
              <option>Parcel</option>
              <option>Electronics</option>
              <option>Clothes</option>
              <option>Other</option>
            </select>
          </label>

          <Field label="Package Weight (kg)" value={form.packageWeight} onChange={(v) => update("packageWeight", v)} type="number" placeholder="Example: 2.5" />
        </div>

        <button disabled={loading} className="mt-8 rounded-2xl bg-blue-600 px-7 py-3 font-black text-white hover:bg-blue-700 disabled:opacity-60">
          {loading ? "Creating..." : "Submit Booking"}
        </button>
      </form>
    </main>
  );
}

function Field({ label, value, onChange, type = "text", placeholder = "" }: { label: string; value: string; onChange: (value: string) => void; type?: string; placeholder?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-slate-700">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} type={type} required className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 focus:border-blue-500" placeholder={placeholder || label} />
    </label>
  );
}
