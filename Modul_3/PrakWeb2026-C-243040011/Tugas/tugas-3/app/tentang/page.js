// app/tentang/page.js
import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-8">
      {/* Header Halaman */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
          Tentang Kofie Boy
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-stone-900">
          Cerita di Balik Secangkir Kopi Kami
        </h1>
        <p className="mt-2 text-sm text-stone-600 leading-relaxed max-w-2xl">
          Didirikan pada tahun 2022, <strong>Kofie Boy</strong> berawal dari impian sederhana: menghadirkan ruang ketiga (third place) bagi siapa saja yang membutuhkan jeda, inspirasi nugas, maupun ruang diskusi hangat bersama sahabat.
        </p>
      </div>

      {/* Grid Informasi Kafe */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-900">
              ☕
            </span>
            <h2 className="text-lg font-bold text-stone-900">Filosofi Racikan</h2>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            Kami percaya kopi yang enak berawal dari respek terhadap petani lokal. Setiap biji kopi kami roasting dalam skala mikro untuk menjaga profil rasa unik manis floral dan cokelat khas nusantara.
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-900">
              🥐
            </span>
            <h2 className="text-lg font-bold text-stone-900">Fresh Baked &amp; Cooked</h2>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            Semua roti, croissant, dan pasta disiapkan segar setiap hari oleh tim dapur kami tanpa bahan pengawet buatan, memastikan rasa lezat dan hangat saat sampai di meja Anda.
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-900">
              ⏰
            </span>
            <h2 className="text-lg font-bold text-stone-900">Jam Layanan Kafe</h2>
          </div>
          <ul className="text-xs text-stone-600 space-y-1.5">
            <li><strong>Senin - Minggu:</strong> 08.00 - 22.00 WIB</li>
            <li><strong>Hari Libur Nasional:</strong> Tetap Buka Melayani Pengunjung</li>
            <li><strong>Lokasi:</strong> Ruko Citywalk IX Galuh Mas, Karawang</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-900">
              🛋️
            </span>
            <h2 className="text-lg font-bold text-stone-900">Area &amp; Fasilitas</h2>
          </div>
          <ul className="text-xs text-stone-600 space-y-1.5">
            <li>&bull; Ruang Indoor AC (Bebas Asap Rokok / Coworking Friendly)</li>
            <li>&bull; Ruang Outdoor Garden (Area Merokok &amp; Santai)</li>
            <li>&bull; Musholla Bersih, Toilet Terawat, &amp; Parkir Luas</li>
          </ul>
        </div>
      </div>

      {/* CTA Bottom */}
      <div className="rounded-2xl bg-amber-100/70 border border-amber-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-amber-950">Ingin Mencoba Menu Kami?</h3>
          <p className="text-xs text-stone-600 mt-0.5">
            Lihat daftar lengkap makanan, kopi susu, dan mocktail segar yang tersedia hari ini.
          </p>
        </div>
        <Link
          href="/menu"
          className="rounded-xl bg-amber-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-amber-800"
        >
          Lihat Semua Menu &rarr;
        </Link>
      </div>
    </div>
  );
}
