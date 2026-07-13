export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4 py-16">
      <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-6 py-4 shadow-lg dark:border-slate-800 dark:bg-slate-900">
        <div className="h-3 w-3 animate-pulse rounded-full bg-sky-600" />
        <div className="h-3 w-3 animate-pulse rounded-full bg-sky-400" />
        <div className="h-3 w-3 animate-pulse rounded-full bg-cyan-400" />
        <p className="ml-2 text-sm text-slate-600 dark:text-slate-400">
          Preparing your experience…
        </p>
      </div>
    </div>
  );
}
