// app/menu/layout.js
export default function MenuLayout({ children }) {
  return (
    <section className="space-y-6">
      {/* Banner Khusus Nested Layout */}
      <div className="rounded-2xl border border-amber-300 bg-amber-100/70 p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-block rounded-full bg-amber-900 px-2.5 py-0.5 text-[10px] font-bold text-amber-50 uppercase tracking-wider">
                Promo Khusus Pelajar &amp; Mahasiswa
              </span>
              <span className="text-xs font-semibold text-amber-950">Diskon 15%</span>
            </div>
            <p className="text-xs text-amber-950/80">
              Tunjukkan Kartu Tanda Mahasiswa (KTM) aktif saat pembayaran kasir pada pukul 13.00 - 17.00 WIB.
            </p>
          </div>
          <span className="text-xs text-amber-800/80 bg-white/60 px-3 py-1.5 rounded-lg border border-amber-200 self-start sm:self-auto font-medium">
            📌 Dari Nested Layout (<code>app/menu/layout.js</code>)
          </span>
        </div>
      </div>

      {/* Konten Halaman Anak (/menu atau /menu/[id]) */}
      {children}
    </section>
  );
}
