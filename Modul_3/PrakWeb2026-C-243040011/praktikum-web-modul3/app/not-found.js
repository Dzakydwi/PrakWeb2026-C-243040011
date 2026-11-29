// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-8 text-center shadow-lg backdrop-blur-sm sm:p-14">
      {/* Background Decorative Circles */}
      <div className="pointer-events-none absolute -top-12 -left-12 h-44 w-44 rounded-full bg-indigo-100/50 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-amber-100/50 blur-2xl" />

      {/* Floating Animated Illustration */}
      <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
        {/* Pulsing glow ring */}
        <div className="absolute inset-0 animate-ping rounded-full bg-slate-200/60 duration-1000" />
        <div className="relative flex h-24 w-24 animate-float items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 text-5xl shadow-md ring-1 ring-slate-300">
          🔍
          <span className="absolute -top-2 -right-2 text-2xl animate-bounce">
            ❓
          </span>
        </div>
      </div>

      {/* Badge */}
      <div className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600 ring-1 ring-rose-200">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" />
        Error 404 • Halaman Tidak Ditemukan
      </div>

      {/* Heading & Text */}
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Ups! Rak Buku Ini Kosong
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
        Buku atau halaman yang kamu tuju sepertinya sedang dipinjam, berpindah rak,
        atau memang belum pernah terdaftar di perpustakaan.
      </p>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/buku"
          className="group flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg active:translate-y-0"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">
            &larr;
          </span>
          Kembali ke Katalog
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50 hover:text-slate-900 hover:shadow active:translate-y-0"
        >
          Ke Beranda
        </Link>
      </div>

      {/* Quick Links Suggestions */}
      <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
        Butuh bantuan? Kunjungi{' '}
        <Link
          href="/tentang"
          className="font-medium text-slate-800 underline hover:text-slate-950"
        >
          Halaman Tentang & Layanan
        </Link>
      </div>
    </div>
  );
}
