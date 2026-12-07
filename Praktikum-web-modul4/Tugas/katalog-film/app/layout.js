import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'CineKu — Katalog Film | Modul 4 Praktikum Web',
  description:
    'Aplikasi Katalog Film dengan Next.js 16, Route Handlers CRUD API, dan Server Component API Publik.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500 text-sm font-black text-slate-950">
                CK
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Cine<span className="text-amber-400">Ku</span>
              </span>
            </Link>

            <div className="flex items-center gap-6 text-sm font-semibold text-slate-300">
              <Link href="/" className="transition hover:text-amber-400">
                Katalog Film
              </Link>
              <Link
                href="/eksplor"
                className="transition hover:text-amber-400"
              >
                Eksplor (API Publik)
              </Link>
              <Link
                href="/api/film"
                target="_blank"
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-amber-300 transition hover:border-amber-500/60"
              >
                JSON API
              </Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-800/80 py-5 text-center text-xs text-slate-500">
          CineKu Katalog Film • Praktikum Web Modul 4 (Next.js 16 App Router &amp;
          Route Handlers)
        </footer>
      </body>
    </html>
  );
}
