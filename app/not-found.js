import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16 text-center">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-xl shadow-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/40">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
          404
        </p>
        <h1 className="mt-3 text-4xl font-semibold">Page not found</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
          The page you are looking for might have been moved or no longer
          exists.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
