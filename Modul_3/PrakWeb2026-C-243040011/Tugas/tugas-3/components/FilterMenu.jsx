// components/FilterMenu.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function FilterMenu({ daftarMenu }) {
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const kategoriList = ['Semua', 'Kopi', 'Non-Kopi', 'Makanan'];

  const filteredMenu =
    kategoriAktif === 'Semua'
      ? daftarMenu
      : daftarMenu.filter((item) => item.kategori === kategoriAktif);

  return (
    <div>
      {/* Tombol Filter Kategori */}
      <div className="mb-6 flex flex-wrap gap-2">
        {kategoriList.map((kat) => (
          <button
            key={kat}
            type="button"
            onClick={() => setKategoriAktif(kat)}
            className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition ${
              kategoriAktif === kat
                ? 'bg-amber-900 text-white shadow-sm'
                : 'bg-white text-stone-700 border border-stone-200 hover:bg-amber-50 hover:text-amber-950'
            }`}
          >
            {kat}
          </button>
        ))}
      </div>

      {/* Grid Katalog Menu */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredMenu.map((menu) => (
          <div
            key={menu.id}
            className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-xs transition hover:border-amber-400 hover:shadow-md"
          >
            <div>
              {/* Header Card Menu */}
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-2xl border border-amber-100">
                  {menu.ikon}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    menu.status === 'Tersedia'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {menu.status}
                </span>
              </div>

              {/* Judul & Kategori */}
              <div className="mt-3">
                <span className="inline-block rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600">
                  {menu.kategori}
                </span>
                <h2 className="mt-1.5 text-lg font-bold text-stone-900">
                  {menu.nama}
                </h2>
              </div>

              {/* Ringkasan */}
              <p className="mt-2 text-xs text-stone-600 line-clamp-2">
                {menu.ringkasan}
              </p>
            </div>

            {/* Footer Card: Harga & Tombol Detail */}
            <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400">Harga</span>
                <p className="text-base font-extrabold text-amber-900">
                  Rp {menu.harga.toLocaleString('id-ID')}
                </p>
              </div>

              <Link
                href={`/menu/${menu.id}`}
                className="rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-amber-900"
              >
                Lihat Detail &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
