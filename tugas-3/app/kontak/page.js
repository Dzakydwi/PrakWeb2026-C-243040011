// app/kontak/page.js
import Link from 'next/link';

export default function KontakPage() {
  const gmapsUrl = 'https://maps.app.goo.gl/NJU4LHzdKn3v5k3C7';

  return (
    <div className="space-y-8">
      {/* Header Halaman */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
          Kunjungi Kami di Galuh Mas
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-stone-900">
          Lokasi &amp; Kontak Kofie Boy
        </h1>
        <p className="mt-2 text-sm text-stone-600 leading-relaxed max-w-2xl">
          Temukan suasana ngopi nyaman, nugas, dan santai bersama teman di <strong>Kofie Boy Karawang</strong>. Kunjungi kafe kami langsung atau hubungi tim kami untuk reservasi dan pesanan.
        </p>
      </div>

      {/* Grid Informasi Kontak & Alamat Asli */}
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Kartu Alamat Asli Google Maps */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-900">
              📍
            </span>
            <h2 className="text-lg font-bold text-stone-900">Alamat Kafe</h2>
          </div>
          <div className="text-xs text-stone-600 leading-relaxed space-y-1">
            <p className="font-semibold text-stone-900 text-sm">Kofie Boy — Galuh Mas Karawang</p>
            <p>
              Jl. Arteri Galuh Mas Raya, Ruko Citywalk IX No. A1-06, Puseurjaya, Kec. Telukjambe Timur, Kabupaten Karawang, Jawa Barat 41361.
            </p>
          </div>

          <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3 text-xs text-amber-950 space-y-1">
            <strong>Patokan:</strong> Berada di kawasan strategis Ruko Citywalk IX Galuh Mas, dekat dengan pusat kuliner &amp; mudah dijangkau dari pusat kota Karawang.
          </div>

          {/* Tombol Google Maps Resmi */}
          <div>
            <a
              href={gmapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-amber-800 shadow-sm"
            >
              🗺️ Buka di Google Maps &rarr;
            </a>
          </div>
        </div>

        {/* Kartu Jam Operasional & Layanan */}
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-900">
              ⏰
            </span>
            <h2 className="text-lg font-bold text-stone-900">Jam Operasional &amp; Kontak</h2>
          </div>
          
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-3 text-xs text-stone-700 space-y-1.5">
            <p className="font-semibold text-stone-900">Waktu Buka Kafe:</p>
            <p>• <strong>Senin - Minggu:</strong> 08.00 - 22.00 WIB</p>
            <p className="text-[11px] text-stone-500">Buka setiap hari melayani Dine-in, Takeaway, dan Delivery.</p>
          </div>

          <ul className="text-xs text-stone-600 space-y-2">
            <li>
              <strong>Pesan Antar Online:</strong>{' '}
              <span className="text-stone-800">Tersedia di GoFood &amp; GrabFood (Kofie Boy Galuh Mas)</span>
            </li>
            <li>
              <strong>Instagram Resmi:</strong>{' '}
              <span className="text-amber-900 font-semibold">@kofieboy</span>
            </li>
          </ul>

          <a
            href="https://wa.me/6281234567890?text=Halo%20Kofie%20Boy,%20saya%20ingin%20tanya%20menu%20dan%20reservasi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 shadow-xs"
          >
            💬 Chat via WhatsApp
          </a>
        </div>
      </div>

      {/* Fasilitas */}
      <div className="rounded-2xl border border-amber-200/80 bg-white p-6 space-y-2">
        <h3 className="font-bold text-amber-950 flex items-center gap-2">
          <span>🛵</span> Fasilitas Pengunjung
        </h3>
        <p className="text-xs text-stone-600 leading-relaxed">
          Tersedia area Indoor ber-AC yang nyaman untuk nongkrong maupun bekerja (WFC), colokan listrik, koneksi Wi-Fi gratis, serta area parkir ruko yang luas dan aman untuk kendaraan roda dua maupun roda empat.
        </p>
      </div>
    </div>
  );
}
