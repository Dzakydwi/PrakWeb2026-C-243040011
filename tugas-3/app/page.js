// app/page.js
import Link from 'next/link';
import { daftarMenu } from '@/data/menu';

export default function HomePage() {
  const menuRekomendasi = daftarMenu.filter((m) => m.rekomendasi).slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-950 via-stone-900 to-amber-900 p-8 sm:p-12 text-white shadow-lg">
        <div className="max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-semibold text-amber-300 border border-amber-400/30">
            ✨ Kofie Boy — Galuh Mas Karawang
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Secangkir Kopi Hangat, <br />
            <span className="text-amber-400">Ribuan Cerita Hebat.</span>
          </h1>
          <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
            Temukan kenyamanan bekerja, nongkrong santai, atau sekadar menikmati kopi arabika berkualitas Nusantara dan aneka hidangan hangat khas Kofie Boy.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <Link
              href="/menu"
              className="rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-amber-950 transition hover:bg-amber-300 shadow-md"
            >
              📖 Jelajahi Menu Kafe
            </Link>
            <Link
              href="/kontak"
              className="rounded-xl border border-stone-400/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              📍 Lokasi &amp; Jam Buka
            </Link>
          </div>
        </div>
      </section>

      {/* Nilai Plus / Fasilitas Kofie Boy */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-amber-200/60 bg-white p-6 shadow-xs">
          <span className="text-3xl">☕</span>
          <h2 className="mt-3 text-base font-bold text-stone-900">Biji Kopi Nusantara</h2>
          <p className="mt-1 text-xs text-stone-600 leading-relaxed">
            Diracik dari biji kopi lokal pilihan Gayo &amp; Toraja dengan proses sangrai presisi dari barista berpengalaman.
          </p>
        </div>
        <div className="rounded-2xl border border-amber-200/60 bg-white p-6 shadow-xs">
          <span className="text-3xl">⚡</span>
          <h2 className="mt-3 text-base font-bold text-stone-900">Wi-Fi Kencang 100 Mbps</h2>
          <p className="mt-1 text-xs text-stone-600 leading-relaxed">
            Setiap meja dilengkapi colokan listrik yang memadai, nyaman untuk nugas kuliah maupun work from cafe (WFC).
          </p>
        </div>
        <div className="rounded-2xl border border-amber-200/60 bg-white p-6 shadow-xs">
          <span className="text-3xl">🌿</span>
          <h2 className="mt-3 text-base font-bold text-stone-900">Suasana Cozy &amp; Asri</h2>
          <p className="mt-1 text-xs text-stone-600 leading-relaxed">
            Tersedia ruang Indoor AC yang tenang bebas asap rokok serta area Outdoor semi-terbuka dengan pepohonan sejuk.
          </p>
        </div>
      </section>

      {/* Menu Andalan Barista */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-stone-900">
              Menu Andalan Barista ⭐
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              Menu paling digemari dan sering dipesan oleh pelanggan setia Kofie Boy.
            </p>
          </div>
          <Link
            href="/menu"
            className="text-sm font-semibold text-amber-900 hover:text-amber-700 hover:underline"
          >
            Semua Menu &rarr;
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {menuRekomendasi.map((item) => (
            <Link
              key={item.id}
              href={`/menu/${item.id}`}
              className="group rounded-2xl border border-stone-200 bg-white p-6 shadow-xs transition hover:border-amber-400 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-3xl border border-amber-100 group-hover:scale-105 transition">
                  {item.ikon}
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                  Favorit
                </span>
              </div>
              <h3 className="mt-4 text-base font-bold text-stone-900 group-hover:text-amber-900 transition">
                {item.nama}
              </h3>
              <p className="mt-1 text-xs text-stone-500 line-clamp-2">
                {item.ringkasan}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                <span className="text-xs text-stone-400 font-medium">{item.kategori}</span>
                <span className="text-sm font-bold text-amber-900">
                  Rp {item.harga.toLocaleString('id-ID')}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
