import Link from 'next/link';

export default function FilmNotFound() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
      <h1 className="text-2xl font-bold text-amber-400">
        404 — Film Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-slate-400">
        ID film yang Anda cari tidak tersedia di API publik Studio Ghibli.
      </p>
      <Link
        href="/eksplor"
        className="mt-5 inline-block rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400"
      >
        Kembali ke Daftar Film
      </Link>
    </div>
  );
}
