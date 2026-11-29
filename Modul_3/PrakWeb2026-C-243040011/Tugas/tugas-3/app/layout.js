// app/layout.js
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'Kofie Boy — Coffee & Eatery',
  description: 'Tempat hangat untuk secangkir kopi nikmat, hidangan lezat, dan obrolan berharga.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#faf7f2] text-stone-900 font-sans">
        {/* Navbar Bersama */}
        <Navbar />

        {/* Konten Halaman */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
          {children}
        </main>

        {/* Footer Kafe Kofie Boy */}
        <footer className="border-t border-amber-200/60 bg-white py-8 text-stone-600">
          <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="font-bold text-amber-950 flex items-center justify-center sm:justify-start gap-1.5">
                ☕ Kofie Boy — Galuh Mas Karawang
              </p>
              <p className="text-xs text-stone-500 mt-1">
                Jl. Arteri Galuh Mas Raya, Ruko Citywalk IX No. A1-06, Karawang &middot; Buka Setiap Hari (08.00 - 22.00 WIB)
              </p>
            </div>
            <div className="text-xs text-stone-500">
              <p>Praktikum Pemrograman Web &copy; 2026 — Modul 3</p>
              <p className="text-[11px] text-stone-400 mt-0.5">Dibuat dengan Next.js 16 (App Router) &amp; Tailwind CSS</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
