export default function LoadingEksplor() {
  return (
    <div className="space-y-4">
      <p className="animate-pulse text-sm font-semibold text-amber-300">
        Sedang mengambil daftar film dari API publik...
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div
            key={n}
            className="h-80 animate-pulse rounded-2xl border border-slate-800 bg-slate-900"
          />
        ))}
      </div>
    </div>
  );
}
