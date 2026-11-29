// components/TombolPesan.jsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function TombolPesan({ namaMenu, harga, status }) {
  const router = useRouter();
  const pathname = usePathname();

  const [jumlah, setJumlah] = useState(1);
  const [peminat, setPeminat] = useState(18);
  const [user, setUser] = useState(null);
  const [pesananSelesai, setPesananSelesai] = useState(false);
  const [nomorMeja, setNomorMeja] = useState('07');

  const isHabis = status === 'Habis';

  // Periksa apakah pengguna sudah login
  function cekStatusLogin() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kofieboy_user');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.isLoggedIn) {
            setUser(parsed);
            return parsed;
          }
        } catch (e) {
          console.error(e);
        }
      }
      setUser(null);
      return null;
    }
    return null;
  }

  useEffect(() => {
    cekStatusLogin();

    const handleAuth = () => {
      cekStatusLogin();
    };

    window.addEventListener('authChange', handleAuth);
    window.addEventListener('storage', handleAuth);

    return () => {
      window.removeEventListener('authChange', handleAuth);
      window.removeEventListener('storage', handleAuth);
    };
  }, []);

  function handleProsesPesan() {
    if (isHabis) return;

    // Cek apakah user sudah login
    const currentUser = cekStatusLogin();

    if (!currentUser) {
      // Jika belum login, arahkan ke login dan bawa URL kembali ke halaman detail ini
      router.push(
        `/login?pesan=${encodeURIComponent(namaMenu)}&jumlah=${jumlah}&redirect=${encodeURIComponent(
          pathname
        )}`
      );
    } else {
      // Jika sudah login, LANGSUNG konfirmasi pesanan (tidak kembali ke login!)
      setPesananSelesai(true);
      setPeminat((prev) => prev + 1);
    }
  }

  function batalkanPesanan() {
    setPesananSelesai(false);
    setPeminat((prev) => (prev > 0 ? prev - 1 : 0));
  }

  function tambahJumlah() {
    setJumlah((prev) => prev + 1);
  }

  function kurangJumlah() {
    if (jumlah > 1) {
      setJumlah((prev) => prev - 1);
    }
  }

  const totalHarga = harga * jumlah;

  return (
    <div className="space-y-4">
      {/* Pengatur Jumlah Porsi (hanya jika belum selesai pesan) */}
      {!isHabis && !pesananSelesai && (
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-stone-700">Jumlah Porsi:</span>
          <div className="flex items-center rounded-lg border border-stone-300 bg-white">
            <button
              type="button"
              onClick={kurangJumlah}
              disabled={jumlah <= 1}
              className="px-3 py-1 text-sm font-bold text-stone-700 hover:bg-stone-100 disabled:opacity-40 rounded-l-lg cursor-pointer"
            >
              -
            </button>
            <span className="px-4 py-1 text-sm font-semibold text-stone-900">
              {jumlah}
            </span>
            <button
              type="button"
              onClick={tambahJumlah}
              className="px-3 py-1 text-sm font-bold text-stone-700 hover:bg-stone-100 rounded-r-lg cursor-pointer"
            >
              +
            </button>
          </div>
          <span className="text-sm text-stone-500">
            Total: <strong className="text-amber-900">Rp {totalHarga.toLocaleString('id-ID')}</strong>
          </span>
        </div>
      )}

      {/* Tampilan Konfirmasi Sukses Pesan jika user sudah login dan memesan */}
      {pesananSelesai ? (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50/90 p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white text-xl shadow-xs">
              ✓
            </span>
            <div>
              <h3 className="text-sm font-bold text-emerald-950">
                Pesanan Berhasil Dikonfirmasi!
              </h3>
              <p className="text-xs text-emerald-800">
                Pemesan: <strong>{user?.nama || 'Pelanggan'}</strong> ({user?.email})
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white/80 border border-emerald-200 p-3.5 text-xs text-stone-700 space-y-1">
            <div className="flex justify-between">
              <span>Item Menu:</span>
              <span className="font-semibold">{jumlah}x {namaMenu}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Tagihan:</span>
              <span className="font-bold text-amber-950">Rp {totalHarga.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between">
              <span>Nomor Meja Dine-in:</span>
              <span className="font-semibold text-stone-800">Meja #{nomorMeja} (Indoor Area)</span>
            </div>
            <div className="flex justify-between text-emerald-800 font-medium pt-1 border-t border-emerald-100">
              <span>Status:</span>
              <span>Sedang Disiapkan Barista ☕</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => router.push('/menu')}
              className="rounded-xl bg-amber-900 px-4 py-2 text-xs font-bold text-white hover:bg-amber-800 cursor-pointer transition shadow-xs"
            >
              Pesan Menu Lainnya &rarr;
            </button>
            <button
              type="button"
              onClick={batalkanPesanan}
              className="text-xs text-stone-500 hover:text-rose-600 underline cursor-pointer"
            >
              Batalkan Pesanan Ini
            </button>
          </div>
        </div>
      ) : (
        /* Tombol Pesan Utama */
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleProsesPesan}
            disabled={isHabis}
            className={`cursor-pointer rounded-xl px-7 py-3 text-sm font-bold transition flex items-center gap-2 ${
              isHabis
                ? 'cursor-not-allowed bg-stone-300 text-stone-500'
                : 'bg-amber-900 text-amber-50 hover:bg-amber-800 shadow-sm active:scale-98'
            }`}
          >
            {isHabis ? (
              'Menu Sedang Habis'
            ) : user ? (
              <>
                <span>🛍️</span>
                <span>Pesan Sekarang ({jumlah} Porsi)</span>
              </>
            ) : (
              <>
                <span>🔑</span>
                <span>Masuk &amp; Pesan ({jumlah} Porsi)</span>
              </>
            )}
          </button>

          <span className="text-xs text-stone-600">
            🔥 <strong>{peminat} pelanggan</strong> telah memesan <em>{namaMenu}</em> minggu ini
          </span>
        </div>
      )}

      {/* Info status login pengguna */}
      {!pesananSelesai && (
        <div className="text-xs text-stone-500">
          {user ? (
            <span className="text-emerald-700 font-medium">
              ✓ Anda masuk sebagai <strong>{user.nama}</strong>. Klik tombol di atas untuk langsung mengirim pesanan ke dapur kafe.
            </span>
          ) : (
            <span className="italic">
              *Anda belum login. Saat memesan, Anda akan diarahkan ke login satu kali lalu otomatis kembali ke halaman ini.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
