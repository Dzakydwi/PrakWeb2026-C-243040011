import Link from 'next/link';
import { Suspense } from 'react';
import LoadingEksplor from './loading';

async function DaftarFilmPublik() {
  const res = await fetch('https://ghibliapi.vercel.app/films?limit=8', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data film dari API publik Studio Ghibli.');
  }

  const daftarFilm = await res.json();

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {daftarFilm.map((film) => (
        <Link
          key={film.id}
          href={`/eksplor/${film.id}`}
          className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 transition hover:-translate-y-1 hover:border-amber-500/60 hover:shadow-lg hover:shadow-amber-500/10"
        >
          <div className="aspect-[2/3] w-full overflow-hidden bg-slate-800">
            <img
              src={film.image}
              alt={film.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-amber-400">
              <span>{film.release_date}</span>
              <span>★ {film.rt_score}%</span>
            </div>
            <h2 className="mt-1.5 line-clamp-1 text-base font-bold text-slate-100 group-hover:text-amber-300">
              {film.title}
            </h2>
            <p className="mt-1 line-clamp-1 text-xs text-slate-400">
              Sutradara: {film.director}
            </p>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
              {film.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function HalamanEksplor() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
            Server Component • API Publik Gratis
          </span>
          <h1 className="mt-2 text-2xl font-bold text-slate-100">
            Eksplor Film Studio Ghibli
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Data diambil langsung di Server Component dari{' '}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-amber-300">
              ghibliapi.vercel.app/films
            </code>
            . Klik kartu untuk melihat detail film.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
        >
          ← Kembali ke Katalog Saya
        </Link>
      </div>

      <Suspense fallback={<LoadingEksplor />}>
        <DaftarFilmPublik />
      </Suspense>
    </section>
  );
}
