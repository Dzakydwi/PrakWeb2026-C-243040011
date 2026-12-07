import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

async function DetailFilmContent({ params }) {
  const { id } = await params;

  const res = await fetch(`https://ghibliapi.vercel.app/films/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    notFound();
  }

  const film = await res.json();

  if (!film || !film.id) {
    notFound();
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 shadow-xl">
      <div className="relative h-56 w-full overflow-hidden bg-slate-800 sm:h-72">
        <img
          src={film.movie_banner || film.image}
          alt={film.title}
          className="h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        <div className="absolute bottom-5 left-6 right-6">
          <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-slate-950">
            Rotten Tomatoes: {film.rt_score}%
          </span>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            {film.title}
          </h1>
          <p className="text-sm text-slate-300">
            {film.original_title} ({film.original_title_romanised})
          </p>
        </div>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-[200px_1fr]">
        <img
          src={film.image}
          alt={film.title}
          className="w-full rounded-xl border border-slate-700 object-cover shadow-md"
        />

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
              <div className="text-[11px] font-semibold uppercase text-slate-400">
                Tahun Rilis
              </div>
              <div className="mt-1 text-sm font-bold text-slate-100">
                {film.release_date}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
              <div className="text-[11px] font-semibold uppercase text-slate-400">
                Durasi
              </div>
              <div className="mt-1 text-sm font-bold text-slate-100">
                {film.running_time} menit
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
              <div className="text-[11px] font-semibold uppercase text-slate-400">
                Sutradara
              </div>
              <div className="mt-1 text-sm font-bold text-slate-100">
                {film.director}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
              <div className="text-[11px] font-semibold uppercase text-slate-400">
                Produser
              </div>
              <div className="mt-1 text-sm font-bold text-slate-100">
                {film.producer}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              Sinopsis
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {film.description}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HalamanDetailFilm({ params }) {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/eksplor"
          className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
        >
          ← Kembali ke Eksplor Film
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="h-96 animate-pulse rounded-2xl border border-slate-800 bg-slate-900" />
        }
      >
        <DetailFilmContent params={params} />
      </Suspense>
    </section>
  );
}
