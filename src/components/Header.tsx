"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clearUser, getUser } from "@/utils/localStorage";

export default function Header() {
  const [name, setName] = useState<string>("");

  useEffect(() => {
    const user = getUser();
    setName(user?.name ?? "");
  }, []);

  const logout = () => {
    clearUser();
    setName("");
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <p className="font-semibold tracking-wide">Smart Todo</p>
        <nav className="flex items-center gap-2 text-sm">
          <Link href="/" className="rounded px-3 py-1.5 text-indigo-700 hover:bg-indigo-50">
            Home
          </Link>
          <Link href="/tasks" className="rounded px-3 py-1.5 hover:bg-slate-100">
            Tasks
          </Link>
          <Link href="/login" className="rounded border border-slate-300 bg-white px-3 py-1.5">
            Login
          </Link>
          <Link
            href="/signup"
            className="rounded bg-indigo-600 px-3 py-1.5 font-medium text-white hover:bg-indigo-700"
          >
            Sign Up
          </Link>
        </nav>
      </div>
      <div className="mx-auto w-full max-w-6xl px-4 pb-2">
        {name ? (
          <p className="text-sm text-slate-600">
            Logged in as {name}{" "}
            <button onClick={logout} className="rounded bg-slate-900 px-2 py-1 text-white">
              Logout
            </button>
          </p>
        ) : null}
      </div>
    </header>
  );
}
