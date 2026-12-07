'use client';

import { useEffect, useState } from 'react';

const GENRE_LIST = ['Semua', 'Aksi', 'Drama', 'Sci-Fi', 'Animasi', 'Horor', 'Komedi'];

export default function KatalogFilmClient() {
  const [daftarFilm, setDaftarFilm] = useState([]);
  const [cari, setCari] = useState('');
  const [filterGenre, setFilterGenre] = useState('Semua');

  // Form tambah film
  const [judul, setJudul] = useState('');
  const [sutradara, setSutradara] = useState('');
  const [genre, setGenre] = useState('Sci-Fi');
  const [tahun, setTahun] = useState('');
  const [rating, setRating] = useState('');

  // State edit rating inline
  const [editId, setEditId] = useState(null);
  const [ratingEdit, setRatingEdit] = useState('');

  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [pesanSukses, setPesanSukses] = useState('');

  async function muatFilm(kata = cari, gen = filterGenre) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (gen !== 'Semua') params.set('genre', gen);

      const query = params.toString();
      const res = await fetch(query ? `/api/film?${query}` : '/api/film');
      if (!res.ok) throw new Error('Gagal memuat daftar film.');
      const json = await res.json();
      setDaftarFilm(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/film');
        if (!res.ok) throw new Error('Gagal memuat daftar film.');
        const json = await res.json();
        setDaftarFilm(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    setPesanSukses('');

    try {
      const res = await fetch('/api/film', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          judul,
          sutradara,
          genre,
          tahun: Number(tahun),
          rating: rating ? Number(rating) : 8.0,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || 'Gagal menambahkan film.');
        return;
      }

      setJudul('');
      setSutradara('');
      setTahun('');
      setRating('');
      setPesanSukses(`"${json.data.judul}" berhasil ditambahkan.`);
      muatFilm(cari, filterGenre);
    } catch {
      setPesanError('Terjadi kesalahan jaringan saat menambah film.');
    }
  }

  async function handleToggleStatus(film) {
    setPesanError('');
    setPesanSukses('');
    const res = await fetch(`/api/film/${film.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sudahDitonton: !film.sudahDitonton }),
    });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal mengubah status tonton.');
      return;
    }
    muatFilm(cari, filterGenre);
  }

  async function handleSimpanRating(id) {
    setPesanError('');
    setPesanSukses('');
    const res = await fetch(`/api/film/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: Number(ratingEdit) }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal memperbarui rating.');
      return;
    }
    setEditId(null);
    setRatingEdit('');
    setPesanSukses('Rating film berhasil diperbarui.');
    muatFilm(cari, filterGenre);
  }

  async function handleHapus(id) {
    setPesanError('');
    setPesanSukses('');
    const res = await fetch(`/api/film/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal menghapus film.');
      return;
    }
    setPesanSukses('Film berhasil dihapus dari katalog.');
    muatFilm(cari, filterGenre);
  }

  const totalSudah = daftarFilm.filter((f) => f.sudahDitonton).length;
  const totalBelum = daftarFilm.length - totalSudah;
  const rataRating =
    daftarFilm.length > 0
      ? (
          daftarFilm.reduce((acc, f) => acc + f.rating, 0) / daftarFilm.length
        ).toFixed(1)
      : '0.0';

  return (
    <div className="space-y-7">
      {/* Header & Ringkasan KPI */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
            Client Component • Route Handler /api/film
          </span>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Katalog Film Pribadi
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Kelola daftar tontonan, rating, dan status film menggunakan API lokal.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-center">
            <div className="text-lg font-bold text-white">
              {daftarFilm.length}
            </div>
            <div className="text-[11px] font-semibold uppercase text-slate-400">
              Total Film
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-center">
            <div className="text-lg font-bold text-emerald-400">
              {totalSudah}
            </div>
            <div className="text-[11px] font-semibold uppercase text-slate-400">
              Sudah Ditonton
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-center">
            <div className="text-lg font-bold text-sky-400">{totalBelum}</div>
            <div className="text-[11px] font-semibold uppercase text-slate-400">
              Watchlist
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2.5 text-center">
            <div className="text-lg font-bold text-amber-400">
              ★ {rataRating}
            </div>
            <div className="text-[11px] font-semibold uppercase text-slate-400">
              Rata-rata
            </div>
          </div>
        </div>
      </div>

      {/* Form Tambah Film */}
      <form
        onSubmit={handleTambah}
        className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-sm"
      >
        <h2 className="text-sm font-bold text-amber-400">
          + Tambah Film Baru (POST /api/film)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="text"
            placeholder="Judul film (mis. Inception)"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none lg:col-span-2"
          />
          <input
            type="text"
            placeholder="Sutradara"
            value={sutradara}
            onChange={(e) => setSutradara(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
          />
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 focus:border-amber-500 focus:outline-none"
          >
            {GENRE_LIST.filter((g) => g !== 'Semua').map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Tahun (mis. 2010)"
            value={tahun}
            onChange={(e) => setTahun(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
          />
          <div className="flex gap-2">
            <input
              type="number"
              step="0.1"
              min="1"
              max="10"
              placeholder="Rating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="w-24 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
            />
            <button
              type="submit"
              className="flex-1 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              Simpan
            </button>
          </div>
        </div>
      </form>

      {/* Pencarian & Filter Genre */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 min-w-[240px] gap-2">
          <input
            type="text"
            placeholder="Cari judul film atau sutradara..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') muatFilm(cari, filterGenre);
            }}
            className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => muatFilm(cari, filterGenre)}
            className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {GENRE_LIST.map((gen) => (
            <button
              key={gen}
              type="button"
              onClick={() => {
                setFilterGenre(gen);
                muatFilm(cari, gen);
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                filterGenre === gen
                  ? 'border-amber-500 bg-amber-500 text-slate-950'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
              }`}
            >
              {gen}
            </button>
          ))}
        </div>
      </div>

      {/* Notifikasi Error / Sukses */}
      {pesanError && (
        <div className="rounded-xl border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
          {pesanError}
        </div>
      )}
      {pesanSukses && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-4 py-3 text-sm text-emerald-200">
          {pesanSukses}
        </div>
      )}

      {/* Daftar Kartu Film */}
      {loading ? (
        <p className="text-sm text-slate-400">Memuat katalog film dari /api/film...</p>
      ) : daftarFilm.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 p-10 text-center text-sm text-slate-400">
          Tidak ada film yang cocok dengan pencarian atau filter Anda.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarFilm.map((film) => (
            <div
              key={film.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-sm transition hover:border-slate-700"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    {film.genre} • {film.tahun}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      film.sudahDitonton
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-sky-500/15 text-sky-300'
                    }`}
                  >
                    {film.sudahDitonton ? 'Sudah Ditonton' : 'Watchlist'}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-white">
                  {film.judul}
                </h3>
                <p className="text-xs text-slate-400">
                  Sutradara: {film.sutradara}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  {editId === film.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        step="0.1"
                        min="1"
                        max="10"
                        value={ratingEdit}
                        onChange={(e) => setRatingEdit(e.target.value)}
                        className="w-20 rounded-lg border border-amber-500 bg-slate-950 px-2.5 py-1 text-xs text-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSimpanRating(film.id)}
                        className="rounded-lg bg-amber-500 px-2.5 py-1 text-xs font-bold text-slate-950 hover:bg-amber-400"
                      >
                        Simpan
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditId(null)}
                        className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="text-sm font-bold text-amber-400">
                        ★ {film.rating} / 10
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditId(film.id);
                          setRatingEdit(String(film.rating));
                        }}
                        className="text-xs font-medium text-slate-400 underline hover:text-amber-300"
                      >
                        Ubah Rating
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-slate-800 pt-3">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(film)}
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
                >
                  {film.sudahDitonton
                    ? 'Pindah ke Watchlist (PATCH)'
                    : 'Tandai Sudah Ditonton (PATCH)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleHapus(film.id)}
                  className="rounded-xl bg-red-500/15 px-3 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-500/25"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
