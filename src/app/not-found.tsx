import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
      <p className="mt-2 text-slate-600">The page you are looking for does not exist.</p>
      <p className="mt-4 flex gap-3">
        <Link className="rounded border px-3 py-2" href="/">Go Home</Link>
        <Link className="rounded border px-3 py-2" href="/tasks">View Tasks</Link>
      </p>
    </section>
  );
}
