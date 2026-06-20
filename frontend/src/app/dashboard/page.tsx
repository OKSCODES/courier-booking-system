"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import type { Booking } from "@/types";
import StatusBadge from "@/components/StatusBadge";
import Loading from "@/components/Loading";

export default function DashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadBookings() {
    try {
      setLoading(true);
      const res = await apiRequest<Booking[]>("/bookings/my-bookings");
      setBookings(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load bookings");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-bold text-blue-600">Customer Dashboard</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">My Bookings</h1>
        </div>
        <Link href="/bookings/new" className="rounded-2xl bg-blue-600 px-5 py-3 text-center font-black text-white hover:bg-blue-700">
          Create Booking
        </Link>
      </div>

      {error && <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">{error}</div>}

      <section className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <Loading />
        ) : bookings.length === 0 ? (
          <div className="p-10 text-center">
            <h2 className="text-xl font-black">No bookings yet</h2>
            <p className="mt-2 text-slate-600">Create your first courier booking to see it here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-5 py-4">Booking ID</th>
                  <th className="px-5 py-4">Receiver Name</th>
                  <th className="px-5 py-4">Package Weight</th>
                  <th className="px-5 py-4">Booking Status</th>
                  <th className="px-5 py-4">Tracking Number</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-bold text-slate-800">#{booking._id.slice(-6).toUpperCase()}</td>
                    <td className="px-5 py-4">{booking.receiverName}</td>
                    <td className="px-5 py-4">{booking.packageWeight} kg</td>
                    <td className="px-5 py-4"><StatusBadge status={booking.status} /></td>
                    <td className="px-5 py-4 font-black text-blue-600">
                      {booking.shipment?.trackingNumber ? (
                        <Link href={`/track?trackingNumber=${booking.shipment.trackingNumber}`}>{booking.shipment.trackingNumber}</Link>
                      ) : (
                        <span className="text-slate-400">Not generated</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
