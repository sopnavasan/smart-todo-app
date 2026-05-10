"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { getUser } from "@/utils/localStorage";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const user = getUser();
    if (!user || user.email !== email || user.password !== password) {
      setError("Invalid email or password");
      return;
    }
    router.push("/");
  };

  return (
    <section className="mx-auto mt-10 max-w-md rounded border bg-white p-6">
      <h1 className="text-2xl font-bold">Login</h1>
      <form className="mt-4 space-y-3" onSubmit={onSubmit}>
        <input
          className="w-full rounded border px-3 py-2"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full rounded border px-3 py-2"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="w-full rounded bg-slate-900 px-4 py-2 text-white" type="submit">
          Sign In
        </button>
      </form>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      <p className="mt-3 text-sm">
        No account? <Link className="underline" href="/signup">Signup</Link>
      </p>
    </section>
  );
}
