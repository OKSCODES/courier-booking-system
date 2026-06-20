"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import type { Booking, Shipment } from "@/types";
import StatusBadge from "@/components/StatusBadge";
import Loading from "@/components/Loading";

export default function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    try {
      setLoading(true);
      const [bookingRes, shipmentRes] = await Promise.all([
        apiRequest<Booking[]>("/bookings"),
        apiRequest<Shipment[]>("/shipments"),
      ]);
      setBookings(bookingRes.data);
      setShipments(shipmentRes.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load admin data");
    } finally {
      setLoading(false);
    }
  }

  async function handleBookingAction(id: string, action: "approve" | "reject") {
    setMessage("");
    setError("");
    try {
      const res = await apiRequest<Booking>(`/bookings/${id}/${action}`, { method: "PATCH" });
      setMessage(res.message || `Booking ${action}d successfully`);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed");
    }
  }

  async function updateShipment(id: string, status: string) {
    setMessage("");
    setError("");
    try {
      const res = await apiRequest<Shipment>(`/shipments/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setMessage(res.message || "Shipment updated successfully");
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Shipment update failed");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <p className="font-bold text-blue-600">Admin Panel</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Manage Bookings & Shipments</h1>
      </div>

      {message && <div className="mt-6 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700">{message}</div>}
      {error && <div className="mt-6 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">{error}</div>}

      {loading ? (
        <div className="mt-8"><Loading /></div>
      ) : (
        <>
          <section className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5">
              <h2 className="text-xl font-black">All Customer Bookings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] text-left text-sm">
                <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-5 py-4">Booking ID</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Receiver</th>
                    <th className="px-5 py-4">Weight</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Tracking</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map((booking) => (
                    <tr key={booking._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4 font-bold">#{booking._id.slice(-6).toUpperCase()}</td>
                      <td className="px-5 py-4">
                        <p className="font-bold">{booking.user?.name || "Customer"}</p>
                        <p className="text-xs text-slate-500">{booking.user?.email}</p>
                      </td>
                      <td className="px-5 py-4">{booking.receiverName}</td>
                      <td className="px-5 py-4">{booking.packageWeight} kg</td>
                      <td className="px-5 py-4"><StatusBadge status={booking.status} /></td>
                      <td className="px-5 py-4 font-black text-blue-600">{booking.shipment?.trackingNumber || "-"}</td>
                      <td className="px-5 py-4">
                        {booking.status === "Pending" ? (
                          <div className="flex gap-2">
                            <button onClick={() => handleBookingAction(booking._id, "approve")} className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-black text-white hover:bg-emerald-700">Approve</button>
                            <button onClick={() => handleBookingAction(booking._id, "reject")} className="rounded-xl bg-red-600 px-3 py-2 text-xs font-black text-white hover:bg-red-700">Reject</button>
                          </div>
                        ) : (
                          <span className="text-xs font-bold text-slate-400">No action</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5">
              <h2 className="text-xl font-black">Shipment Status Workflow</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-5 py-4">Tracking Number</th>
                    <th className="px-5 py-4">Receiver</th>
                    <th className="px-5 py-4">Current Status</th>
                    <th className="px-5 py-4">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {shipments.map((shipment) => (
                    <tr key={shipment._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4 font-black text-blue-600">{shipment.trackingNumber}</td>
                      <td className="px-5 py-4">{shipment.booking?.receiverName || "-"}</td>
                      <td className="px-5 py-4"><StatusBadge status={shipment.currentStatus} /></td>
                      <td className="px-5 py-4">
                        <select value={shipment.currentStatus} onChange={(e) => updateShipment(shipment._id, e.target.value)} disabled={shipment.currentStatus === "Delivered"} className="rounded-xl border border-slate-300 px-3 py-2 font-bold disabled:bg-slate-100 disabled:text-slate-400">
                          <option>Approved</option>
                          <option>In Transit</option>
                          <option>Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
