import { NextResponse } from 'next/server';
import { getSemuaFilm } from '@/lib/filmStore';

// GET /api/film, /api/film?cari=..., atau /api/film?genre=...
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const genre = (searchParams.get('genre') || '').trim();

  let hasil = getSemuaFilm();

  if (kataKunci) {
    hasil = hasil.filter(
      (f) =>
        f.judul.toLowerCase().includes(kataKunci) ||
        f.sutradara.toLowerCase().includes(kataKunci)
    );
  }

  if (genre && genre !== 'Semua') {
    hasil = hasil.filter(
      (f) => f.genre.toLowerCase() === genre.toLowerCase()
    );
  }

  return NextResponse.json(
    { total: hasil.length, data: hasil },
    { status: 200 }
  );
}

// POST /api/film untuk menambah film baru
export async function POST(request) {
  try {
    const body = await request.json();
    const judul = (body.judul || '').trim();
    const sutradara = (body.sutradara || 'Tidak Diketahui').trim();
    const genre = (body.genre || 'Drama').trim();
    const tahun = Number(body.tahun);
    const rating = body.rating !== undefined ? Number(body.rating) : 8.0;

    if (!judul || !Number.isInteger(tahun) || tahun < 1888 || tahun > 2100) {
      return NextResponse.json(
        { pesan: 'Judul film dan tahun rilis valid (1888-2100) wajib diisi.' },
        { status: 400 }
      );
    }

    if (Number.isNaN(rating) || rating < 1 || rating > 10) {
      return NextResponse.json(
        { pesan: 'Rating film harus berupa angka antara 1 sampai 10.' },
        { status: 400 }
      );
    }

    const daftarFilm = getSemuaFilm();
    const idBaru =
      daftarFilm.length > 0
        ? Math.max(...daftarFilm.map((f) => f.id)) + 1
        : 1;

    const filmBaru = {
      id: idBaru,
      judul,
      sutradara: sutradara || 'Tidak Diketahui',
      genre,
      tahun,
      rating: Number(rating.toFixed(1)),
      sudahDitonton: Boolean(body.sudahDitonton),
    };

    daftarFilm.push(filmBaru);

    return NextResponse.json(
      { pesan: 'Film berhasil ditambahkan ke katalog.', data: filmBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}
