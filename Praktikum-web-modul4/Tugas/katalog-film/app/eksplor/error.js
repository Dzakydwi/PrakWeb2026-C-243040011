'use client';

export default function ErrorEksplor({ error, reset }) {
  return (
    <div className="rounded-2xl border border-red-500/30 bg-red-950/40 p-8 text-center">
      <h2 className="text-lg font-bold text-red-300">
        Gagal Memuat Data Film Publik
      </h2>
      <p className="mt-2 text-sm text-red-200/80">{error.message}</p>
      <button
        onClick={() => reset()}
        className="mt-5 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500"
      >
        Coba Muat Ulang
      </button>
    </div>
  );
}
