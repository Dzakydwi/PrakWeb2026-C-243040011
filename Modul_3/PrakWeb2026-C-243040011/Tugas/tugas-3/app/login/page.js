// app/login/page.js
'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pesanMenu = searchParams.get('pesan');
  const redirectUrl = searchParams.get('redirect') || '/menu';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [sukses, setSukses] = useState(false);
  const [sudahLogin, setSudahLogin] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Periksa apakah user sebenarnya sudah login
    const savedUser = localStorage.getItem('kofieboy_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        if (user && user.isLoggedIn) {
          setSudahLogin(true);
          setCurrentUser(user);
        }
      } catch (err) {
        console.error(err);
      }
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      // Simpan status login ke localStorage
      const namaUser = email.split('@')[0];
      const userData = {
        email,
        nama: namaUser.charAt(0).toUpperCase() + namaUser.slice(1),
        isLoggedIn: true,
        loginAt: new Date().toISOString(),
      };

      localStorage.setItem('kofieboy_user', JSON.stringify(userData));
      window.dispatchEvent(new Event('authChange'));

      setLoading(false);
      setSukses(true);

      // Redirect kembali ke halaman asal (atau rute pemesanan)
      setTimeout(() => {
        router.push(redirectUrl);
      }, 1000);
    }, 800);
  }

  function handleLogout() {
    localStorage.removeItem('kofieboy_user');
    window.dispatchEvent(new Event('authChange'));
    setSudahLogin(false);
    setCurrentUser(null);
  }

  return (
    <div className="mx-auto max-w-md py-6">
      <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        {/* Header Form */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-3xl text-amber-900 shadow-inner">
            ☕
          </div>
          <h1 className="text-2xl font-extrabold text-stone-900">
            {sudahLogin ? 'Akun Kofie Boy' : 'Masuk ke Kofie Boy'}
          </h1>
          <p className="text-xs text-stone-500">
            {sudahLogin
              ? 'Anda saat ini sudah terhubung ke akun member Kofie Boy.'
              : 'Masuk ke akun Anda untuk menyelesaikan pesanan dan menikmati promo member.'}
          </p>
        </div>

        {/* Jika sudah login, tampilkan info akun dan tombol lanjutkan pemesanan */}
        {sudahLogin ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-center space-y-2">
              <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                ✓ Sesi Aktif
              </span>
              <p className="text-sm font-bold text-stone-900">
                Hai, {currentUser?.nama || 'Member'}!
              </p>
              <p className="text-xs text-stone-600">{currentUser?.email}</p>
            </div>

            {pesanMenu && (
              <div className="rounded-xl bg-amber-100/60 border border-amber-300 p-3 text-xs text-amber-950 text-center">
                Siap melanjutkan pemesanan <strong>{pesanMenu}</strong>?
              </div>
            )}

            <div className="flex flex-col gap-2 pt-2">
              <Link
                href={redirectUrl}
                className="w-full text-center rounded-xl bg-amber-900 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amber-800"
              >
                Lanjutkan Pemesanan Sekarang &rarr;
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full text-center rounded-xl border border-stone-300 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
              >
                Ganti Akun / Keluar
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Notifikasi jika diarahkan karena memesan menu */}
            {pesanMenu && (
              <div className="mt-5 rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 flex items-center gap-2">
                <span>🛒</span>
                <span>
                  Silakan login terlebih dahulu untuk melanjutkan pemesanan{' '}
                  <strong>{pesanMenu}</strong>.
                </span>
              </div>
            )}

            {/* Notifikasi Berhasil Login */}
            {sukses && (
              <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-300 p-3.5 text-xs font-semibold text-emerald-800">
                ✓ Berhasil masuk! Mengarahkan Anda kembali ke pesanan...
              </div>
            )}

            {/* Form Login */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
                  Email atau No. Handphone
                </label>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contoh: dzaky@gmail.com"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-800 focus:ring-2 focus:ring-amber-200"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
                    Password
                  </label>
                  <a href="#" className="text-[11px] text-amber-800 hover:underline">
                    Lupa password?
                  </a>
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-amber-800 focus:ring-2 focus:ring-amber-200"
                />
              </div>

              <button
                type="submit"
                disabled={loading || sukses}
                className="w-full cursor-pointer rounded-xl bg-amber-900 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amber-800 disabled:opacity-50"
              >
                {loading ? 'Memverifikasi...' : 'Masuk Sekarang & Lanjutkan Pesanan'}
              </button>
            </form>

            {/* Demo Cepat Login */}
            <div className="mt-4 pt-4 border-t border-stone-100 text-center">
              <button
                type="button"
                onClick={() => {
                  setEmail('dzaky.member@kofieboy.com');
                  setPassword('12345678');
                }}
                className="text-xs text-amber-900 font-semibold hover:underline cursor-pointer"
              >
                ⚡ Klik untuk isi otomatis akun demo pelanggan
              </button>
            </div>

            {/* Footer Card */}
            <div className="mt-6 text-center text-xs text-stone-500">
              Belum punya akun member?{' '}
              <Link href="/menu" className="font-bold text-amber-900 hover:underline">
                Kembali ke Katalog Menu
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="text-center py-10 text-stone-500 text-sm">
          Memuat form login...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
