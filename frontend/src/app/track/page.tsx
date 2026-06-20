"use client";

import { FormEvent, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { apiRequest } from "@/lib/api";
import type { Shipment } from "@/types";
import StatusBadge from "@/components/StatusBadge";

function TrackContent() {
  const params = useSearchParams();
  const [trackingNumber, setTrackingNumber] = useState(params.get("trackingNumber") || "");
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchShipment(value = trackingNumber) {
    const clean = value.trim().toUpperCase();
    if (!clean) return;

    setError("");
    setShipment(null);
    setLoading(true);

    try {
      const res = await apiRequest<Shipment>(`/shipments/track/${clean}`);
      setShipment(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Shipment not found");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    searchShipment();
  }

  useEffect(() => {
    const number = params.get("trackingNumber");
    if (number) searchShipment(number);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="font-bold text-blue-600">Shipment Tracking</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">Track your courier shipment</h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">Enter your tracking number like TRK-1001 to view current status and activity timeline.</p>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row">
        <input value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} className="flex-1 rounded-2xl px-5 py-4 font-bold uppercase" placeholder="Enter tracking number" />
        <button disabled={loading} className="rounded-2xl bg-blue-600 px-7 py-4 font-black text-white hover:bg-blue-700 disabled:opacity-60">
          {loading ? "Searching..." : "Track"}
        </button>
      </form>

      {error && <div className="mx-auto mt-6 max-w-2xl rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">{error}</div>}

      {shipment && (
        <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold text-slate-500">Tracking Number</p>
                <h2 className="mt-1 text-3xl font-black text-blue-600">{shipment.trackingNumber}</h2>
              </div>
              <StatusBadge status={shipment.currentStatus} />
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <Info label="Current Status" value={shipment.currentStatus} />
              <Info label="Created Date" value={new Date(shipment.createdAt).toLocaleDateString()} />
              <Info label="Package" value={shipment.booking?.packageType || "-"} />
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-black">Activity Timeline</h3>
            <div className="mt-6 space-y-5">
              {shipment.activityTimeline?.map((activity, index) => (
                <div key={`${activity.status}-${index}`} className="flex gap-4">
                  <div className="mt-1 h-4 w-4 rounded-full bg-blue-600 ring-4 ring-blue-100" />
                  <div>
                    <p className="font-black">{activity.message}</p>
                    <p className="text-sm text-slate-500">{new Date(activity.date).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 font-black text-slate-900">{value}</p>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<main className="p-10 text-center font-bold">Loading tracking page...</main>}>
      <TrackContent />
    </Suspense>
  );
}
