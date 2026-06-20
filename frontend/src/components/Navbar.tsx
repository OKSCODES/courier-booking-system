"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAuthUser, logout } from "@/lib/auth";
import type { User } from "@/types";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setUser(getAuthUser());
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-black text-slate-950">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
            OC
          </span>
          Our Courier
        </Link>

        <div className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
          <Link href="/track" className="hover:text-blue-600">Track</Link>
          {user && <Link href="/dashboard" className="hover:text-blue-600">Dashboard</Link>}
          {user?.role === "admin" && <Link href="/admin" className="hover:text-blue-600">Admin</Link>}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 sm:inline">
                {user.name}
              </span>
              <button onClick={logout} className="rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100">
                Login
              </Link>
              <Link href="/register" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
