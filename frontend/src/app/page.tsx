import Link from "next/link";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center">
            <p className="mb-4 inline-flex w-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
              Fast • Secure • Trackable Courier Service
            </p>
            <h1 className="max-w-2xl text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Book couriers and track shipments from one clean dashboard.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Create courier bookings, let admins approve shipments, and track every package using an automatic tracking number.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/bookings/new" className="rounded-full bg-blue-600 px-7 py-4 text-center text-sm font-black text-white shadow-xl shadow-blue-200 hover:bg-blue-700">
                Create Booking
              </Link>
              <Link href="/track" className="rounded-full border border-slate-300 bg-white px-7 py-4 text-center text-sm font-black text-slate-800 hover:border-blue-300 hover:text-blue-700">
                Track Shipment
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white bg-white/80 p-5 shadow-2xl shadow-blue-100 backdrop-blur">
            <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Tracking Number</p>
                  <h2 className="mt-1 text-3xl font-black">TRK-1001</h2>
                </div>
                <span className="rounded-full bg-emerald-400/20 px-4 py-2 text-sm font-bold text-emerald-300">In Transit</span>
              </div>
              <div className="mt-10 space-y-5">
                {["Booking Created", "Approved by Admin", "In Transit", "Delivered"].map((item, index) => (
                  <div key={item} className="flex items-center gap-4">
                    <div className={`grid h-9 w-9 place-items-center rounded-full text-sm font-black ${index < 3 ? "bg-blue-500" : "bg-slate-700"}`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-bold">{item}</p>
                      <p className="text-sm text-slate-400">Shipment workflow update</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-16 sm:px-6 md:grid-cols-3 lg:px-8">
        {[
          ["JWT Authentication", "Secure login and protected customer/admin routes."],
          ["Admin Control", "Approve, reject, and update shipment statuses."],
          ["Live Tracking", "Search by tracking number and view timeline history."],
        ].map(([title, text]) => (
          <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-black text-slate-950">{title}</h3>
            <p className="mt-3 leading-7 text-slate-600">{text}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
