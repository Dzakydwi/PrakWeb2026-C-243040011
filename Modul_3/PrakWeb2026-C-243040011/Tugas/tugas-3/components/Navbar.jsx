// components/Navbar.jsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/menu', label: 'Katalog Menu' },
  { href: '/tentang', label: 'Tentang Kafe' },
  { href: '/kontak', label: 'Lokasi & Kontak' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState(null);

  function cekUser() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kofieboy_user');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.isLoggedIn) {
            setUser(parsed);
            return;
          }
        } catch (e) {
          console.error(e);
        }
      }
      setUser(null);
    }
  }

  useEffect(() => {
    cekUser();

    const handleAuth = () => {
      cekUser();
    };

    window.addEventListener('authChange', handleAuth);
    window.addEventListener('storage', handleAuth);

    return () => {
      window.removeEventListener('authChange', handleAuth);
      window.removeEventListener('storage', handleAuth);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem('kofieboy_user');
    window.dispatchEvent(new Event('authChange'));
    setUser(null);
  }

  return (
    <header className="sticky top-0 z-20 border-b border-amber-200/70 bg-[#faf7f2]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-900 text-xl text-amber-100 shadow-sm transition group-hover:scale-105">
            ☕
          </span>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-amber-950">
              Kofie Boy
            </span>
            <span className="text-[10px] uppercase tracking-widest text-amber-700 font-medium">
              Coffee &amp; Eatery
            </span>
          </div>
        </Link>

        {/* Menu Navigasi dengan Active Link */}
        <div className="flex items-center gap-2 sm:gap-4">
          <ul className="flex items-center gap-1 sm:gap-2">
            {daftarLink.map((item) => {
              const aktif =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      aktif
                        ? 'bg-amber-900 text-amber-50 shadow-sm'
                        : 'text-stone-700 hover:bg-amber-100/80 hover:text-amber-950'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Bagian Status Login / Tombol Masuk */}
          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block rounded-xl bg-amber-100/80 px-3 py-1.5 text-xs font-bold text-amber-950 border border-amber-200">
                👤 {user.nama}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 border border-rose-200 transition cursor-pointer"
                title="Keluar dari akun"
              >
                Keluar
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className={`rounded-xl px-4 py-2 text-xs font-bold transition border ${
                pathname === '/login'
                  ? 'bg-amber-900 text-white border-amber-900'
                  : 'border-amber-900/30 text-amber-950 bg-amber-50/50 hover:bg-amber-900 hover:text-white'
              }`}
            >
              👤 Masuk
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
