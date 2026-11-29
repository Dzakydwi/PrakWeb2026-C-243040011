// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="my-8 rounded-3xl border border-amber-200 bg-white p-10 sm:p-14 text-center shadow-xs">
      <span className="text-6xl">☕💔</span>
      <p className="mt-4 text-5xl font-extrabold text-amber-950">404</p>
      <h1 className="mt-2 text-2xl font-bold text-stone-900">
        Menu atau Halaman Tidak Ditemukan
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-stone-600 leading-relaxed">
        Maaf, barista Kofie Boy tidak menemukan halaman atau menu yang sedang Anda cari. Mungkin tautan salah ketik atau menu sudah tidak tersedia.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/menu"
          className="rounded-xl bg-amber-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-800 shadow-sm"
        >
          Lihat Katalog Menu
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-stone-300 bg-stone-50 px-6 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
