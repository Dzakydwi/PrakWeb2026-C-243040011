// app/menu/[id]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarMenu } from '@/data/menu';
import TombolPesan from '@/components/TombolPesan';

// Pra-render semua id menu untuk performa optimal
export function generateStaticParams() {
  return daftarMenu.map((menu) => ({ id: menu.id }));
}

// Next.js 16: params harus dibaca dengan await params
export default async function DetailMenuPage({ params }) {
  const { id } = await params;
  const menu = daftarMenu.find((item) => item.id === id);

  if (!menu) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Tombol Navigasi Kembali */}
      <Link
        href="/menu"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-amber-950 transition"
      >
        &larr; Kembali ke Katalog Menu
      </Link>

      {/* Kartu Detail Menu */}
      <article className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-xs">
        {/* Header Detail */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-amber-50 text-5xl border border-amber-100 shadow-inner">
            {menu.ikon}
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                {menu.kategori}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  menu.status === 'Tersedia'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {menu.status}
              </span>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                Rp {menu.harga.toLocaleString('id-ID')}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
              {menu.nama}
            </h1>
            <p className="text-xs text-stone-500">
              Estimasi Waktu Penyajian: <strong>{menu.waktuSaji}</strong> &middot; Nilai Kalori: <strong>{menu.kalori}</strong>
            </p>
          </div>
        </div>

        {/* Deskripsi Menu */}
        <div className="mt-8 space-y-3 border-t border-stone-100 pt-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-950">
            Deskripsi &amp; Racikan Bahan
          </h2>
          <p className="text-sm leading-relaxed text-stone-700">
            {menu.deskripsi}
          </p>
        </div>

        {/* Informasi Penyajian */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 text-xs text-stone-600">
            <strong className="text-stone-900 block mb-1">⏱️ Waktu Saji:</strong>
            {menu.waktuSaji} (Disajikan segar oleh barista saat dipesan)
          </div>
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 text-xs text-stone-600">
            <strong className="text-stone-900 block mb-1">🔥 Nilai Energi:</strong>
            {menu.kalori} per porsi standar
          </div>
        </div>

        {/* Bagian Client Component: Interaksi Pemesanan */}
        <div className="mt-8 border-t border-stone-100 pt-6">
          <TombolPesan
            namaMenu={menu.nama}
            harga={menu.harga}
            status={menu.status}
          />
        </div>
      </article>
    </div>
  );
}
