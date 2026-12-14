import { Suspense } from "react";
import Link from "next/link";
import {
  createWatchlist,
  deleteWatchlist,
  getWatchlist,
  updateWatchlist,
} from "./actions";

interface HomePageProps {
  searchParams: Promise<{ q?: string }>;
}

const PRESET_POSTERS = [
  { label: "3726 mdpl", value: "/posters/3726-mdpl.jpg" },
  { label: "The Conjuring", value: "/posters/the-conjuring.jpg" },
  { label: "Avengers: Doomsday", value: "/posters/avengers-doomsday.jpg" },
];

const STATUS_BADGE: Record<string, string> = {
  "Belum Ditonton": "bg-neutral-800 text-neutral-300 border-neutral-700",
  "Sedang Ditonton": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Selesai: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

const inputClass =
  "w-full rounded-lg border border-neutral-700/80 bg-neutral-950/90 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition";

const fileInputClass =
  "w-full rounded-lg border border-neutral-700/80 bg-neutral-950/90 px-2.5 py-1.5 text-xs text-neutral-300 file:mr-3 file:rounded-md file:border-0 file:bg-neutral-800 file:px-3 file:py-1 file:text-xs file:font-medium file:text-neutral-200 hover:file:bg-neutral-700 cursor-pointer";

function getDisplayPoster(title: string, posterUrl: string | null): string | null {
  if (posterUrl) return posterUrl;
  const lower = title.toLowerCase();
  if (lower.includes("3726")) return "/posters/3726-mdpl.jpg";
  if (lower.includes("conjuring")) return "/posters/the-conjuring.jpg";
  if (lower.includes("avengers") || lower.includes("doomsday")) {
    return "/posters/avengers-doomsday.jpg";
  }
  return null;
}

async function WatchlistContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const items = await getWatchlist(q);

  return (
    <div className="space-y-6">
      {/* FORMULIR PENCARIAN (SEARCH DENGAN `contains`) */}
      <form method="GET" className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Cari judul film atau series..."
          className={`${inputClass} flex-1`}
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-lg border border-neutral-700 bg-neutral-800 hover:bg-neutral-700 px-5 py-2 text-sm font-medium text-neutral-100 transition cursor-pointer"
          >
            Cari
          </button>
          {q ? (
            <Link
              href="/"
              className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800 transition flex items-center"
            >
              Reset
            </Link>
          ) : null}
        </div>
      </form>

      {/* DAFTAR READ, UPDATE, & DELETE */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
            Daftar Watchlist ({items.length})
          </h2>
          {q ? (
            <span className="text-xs text-neutral-400">
              Hasil pencarian: <strong className="text-neutral-200">{q}</strong>
            </span>
          ) : null}
        </div>

        {items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-neutral-800 bg-neutral-900/30 p-8 text-center text-sm text-neutral-400">
            {q
              ? `Tidak ada judul yang cocok dengan "${q}".`
              : "Belum ada film atau series di watchlist. Tambahkan dari form di atas."}
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => {
              const statusStyle =
                STATUS_BADGE[item.status] ??
                "bg-neutral-800 text-neutral-300 border-neutral-700";
              const posterSrc = getDisplayPoster(item.title, item.posterUrl);
              const isCustomUploadedPoster =
                posterSrc !== null &&
                !PRESET_POSTERS.some((preset) => preset.value === posterSrc);

              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-4 sm:p-5 shadow-md"
                >
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                    {/* POSTER FILM / SERIES */}
                    <div className="shrink-0">
                      {posterSrc ? (
                        <img
                          src={posterSrc}
                          alt={`Poster ${item.title}`}
                          className="w-28 sm:w-32 aspect-[2/3] rounded-xl object-cover border border-neutral-700/80 shadow-sm"
                        />
                      ) : (
                        <div className="w-28 sm:w-32 aspect-[2/3] rounded-xl border border-dashed border-neutral-700 bg-neutral-950 flex flex-col items-center justify-center text-center p-2 text-xs text-neutral-500">
                          <span className="font-medium text-neutral-400">
                            No Poster
                          </span>
                          <span className="text-[10px] mt-1">
                            Upload gambar
                          </span>
                        </div>
                      )}
                    </div>

                    {/* KONTEN & FORM UPDATE / DELETE */}
                    <div className="flex-1 min-w-0 space-y-4">
                      {/* RINGKASAN BADGE ITEM */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800/80 pb-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-xs font-medium text-blue-300">
                            {item.type}
                          </span>
                          <span
                            className={`rounded-md border px-2.5 py-0.5 text-xs font-medium ${statusStyle}`}
                          >
                            {item.status}
                          </span>
                          {item.isFavorite ? (
                            <span className="rounded-md bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                              ★ Favorit
                            </span>
                          ) : null}
                        </div>
                        <span className="rounded-md bg-neutral-950 border border-neutral-800 px-2.5 py-0.5 text-xs font-semibold text-neutral-300">
                          Rating:{" "}
                          <span className="text-amber-300">
                            {item.rating ? `${item.rating}/10` : "-"}
                          </span>
                        </span>
                      </div>

                      {/* FORMULIR UPDATE */}
                      <form action={updateWatchlist} className="space-y-3">
                        <input type="hidden" name="id" value={item.id} />

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                          <div className="sm:col-span-6 space-y-1">
                            <label className="block text-[11px] font-medium text-neutral-400">
                              Judul
                            </label>
                            <input
                              type="text"
                              name="title"
                              defaultValue={item.title}
                              required
                              className={`${inputClass} font-medium`}
                            />
                          </div>

                          <div className="sm:col-span-3 space-y-1">
                            <label className="block text-[11px] font-medium text-neutral-400">
                              Tipe
                            </label>
                            <select
                              name="type"
                              defaultValue={item.type}
                              className={inputClass}
                            >
                              <option value="Film">Film</option>
                              <option value="Series">Series</option>
                            </select>
                          </div>

                          <div className="sm:col-span-3 space-y-1">
                            <label className="block text-[11px] font-medium text-neutral-400">
                              Rating (1-10)
                            </label>
                            <input
                              type="number"
                              name="rating"
                              min={1}
                              max={10}
                              defaultValue={item.rating ?? ""}
                              placeholder="-"
                              className={inputClass}
                            />
                          </div>

                          <div className="sm:col-span-4 space-y-1">
                            <label className="block text-[11px] font-medium text-neutral-400">
                              Status
                            </label>
                            <select
                              name="status"
                              defaultValue={item.status}
                              className={inputClass}
                            >
                              <option value="Belum Ditonton">
                                Belum Ditonton
                              </option>
                              <option value="Sedang Ditonton">
                                Sedang Ditonton
                              </option>
                              <option value="Selesai">Selesai</option>
                            </select>
                          </div>

                          <div className="sm:col-span-4 space-y-1">
                            <label className="block text-[11px] font-medium text-neutral-400">
                              Pilih Poster Tersedia
                            </label>
                            <select
                              name="posterUrl"
                              defaultValue={posterSrc ?? ""}
                              className={inputClass}
                            >
                              <option value="">Otomatis dari Judul</option>
                              {PRESET_POSTERS.map((preset) => (
                                <option key={preset.value} value={preset.value}>
                                  {preset.label}
                                </option>
                              ))}
                              {isCustomUploadedPoster && posterSrc ? (
                                <option value={posterSrc}>
                                  Poster Terupload
                                </option>
                              ) : null}
                            </select>
                          </div>

                          <div className="sm:col-span-4 space-y-1">
                            <label className="block text-[11px] font-medium text-neutral-400">
                              Atau Upload Poster Baru
                            </label>
                            <input
                              type="file"
                              name="posterFile"
                              accept="image/*"
                              className={fileInputClass}
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <label className="inline-flex items-center gap-2 text-xs text-neutral-300 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              name="isFavorite"
                              defaultChecked={item.isFavorite}
                              className="h-4 w-4 rounded accent-amber-400"
                            />
                            <span>Tandai sebagai Favorit</span>
                          </label>

                          <button
                            type="submit"
                            className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 text-xs font-medium text-white transition cursor-pointer"
                          >
                            Simpan Perubahan
                          </button>
                        </div>
                      </form>

                      {/* FOOTER & FORMULIR DELETE */}
                      <div className="flex items-center justify-between border-t border-neutral-800/80 pt-3">
                        <span className="text-xs text-neutral-500">
                          Ditambahkan:{" "}
                          {new Date(item.createdAt).toLocaleDateString(
                            "id-ID",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </span>
                        <form action={deleteWatchlist}>
                          <input type="hidden" name="id" value={item.id} />
                          <button
                            type="submit"
                            className="rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400 transition cursor-pointer"
                          >
                            Hapus
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8">
      <header className="space-y-1.5 border-b border-neutral-800 pb-5">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-100">
          Watchlist Film &amp; Series
        </h1>
        <p className="text-sm text-neutral-400">
          Kelola daftar tontonan Anda — Next.js App Router, Server Actions,
          Prisma ORM &amp; Supabase
        </p>
      </header>

      {/* FORMULIR CREATE (TAMBAH WATCHLIST) */}
      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-4 sm:p-5 space-y-4 shadow-md">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-300">
          Tambah Koleksi Baru
        </h2>
        <form
          action={createWatchlist}
          className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
        >
          <div className="sm:col-span-5 space-y-1">
            <label className="block text-xs font-medium text-neutral-400">
              Judul Film / Series
            </label>
            <input
              type="text"
              name="title"
              placeholder="Contoh: Avengers: Doomsday"
              required
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="block text-xs font-medium text-neutral-400">
              Tipe
            </label>
            <select name="type" defaultValue="Film" className={inputClass}>
              <option value="Film">Film</option>
              <option value="Series">Series</option>
            </select>
          </div>

          <div className="sm:col-span-3 space-y-1">
            <label className="block text-xs font-medium text-neutral-400">
              Status
            </label>
            <select
              name="status"
              defaultValue="Belum Ditonton"
              className={inputClass}
            >
              <option value="Belum Ditonton">Belum Ditonton</option>
              <option value="Sedang Ditonton">Sedang Ditonton</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label className="block text-xs font-medium text-neutral-400">
              Rating (1-10)
            </label>
            <input
              type="number"
              name="rating"
              min={1}
              max={10}
              placeholder="1 - 10"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-4 space-y-1">
            <label className="block text-xs font-medium text-neutral-400">
              Pilih Poster Tersedia
            </label>
            <select name="posterUrl" defaultValue="" className={inputClass}>
              <option value="">Otomatis dari Judul</option>
              {PRESET_POSTERS.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-4 space-y-1">
            <label className="block text-xs font-medium text-neutral-400">
              Atau Upload Poster dari Komputer
            </label>
            <input
              type="file"
              name="posterFile"
              accept="image/*"
              className={fileInputClass}
            />
          </div>

          <div className="sm:col-span-4 flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="inline-flex items-center gap-2 text-sm text-neutral-300 cursor-pointer select-none">
              <input
                type="checkbox"
                name="isFavorite"
                className="h-4 w-4 rounded accent-amber-400"
              />
              <span>Favorit</span>
            </label>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-2 text-sm font-medium text-white transition cursor-pointer"
            >
              + Tambah ke Watchlist
            </button>
          </div>
        </form>
      </section>

      <Suspense
        fallback={
          <div className="rounded-xl border border-neutral-800 bg-neutral-900/30 p-6 text-sm text-neutral-400">
            Memuat data watchlist...
          </div>
        }
      >
        <WatchlistContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
