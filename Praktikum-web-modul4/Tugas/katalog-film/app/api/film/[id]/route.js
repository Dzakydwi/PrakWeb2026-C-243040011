import { NextResponse } from 'next/server';
import { getSemuaFilm, setSemuaFilm } from '@/lib/filmStore';

// GET /api/film/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((f) => f.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: film }, { status: 200 });
}

// PATCH /api/film/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((f) => f.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    if (body.judul !== undefined) {
      const judulBaru = String(body.judul).trim();
      if (!judulBaru) {
        return NextResponse.json(
          { pesan: 'Judul film tidak boleh kosong.' },
          { status: 400 }
        );
      }
      film.judul = judulBaru;
    }

    if (body.rating !== undefined) {
      const ratingBaru = Number(body.rating);
      if (Number.isNaN(ratingBaru) || ratingBaru < 1 || ratingBaru > 10) {
        return NextResponse.json(
          { pesan: 'Rating film harus antara 1 sampai 10.' },
          { status: 400 }
        );
      }
      film.rating = Number(ratingBaru.toFixed(1));
    }

    if (typeof body.sudahDitonton === 'boolean') {
      film.sudahDitonton = body.sudahDitonton;
    }

    if (body.genre !== undefined && String(body.genre).trim()) {
      film.genre = String(body.genre).trim();
    }

    if (body.sutradara !== undefined && String(body.sutradara).trim()) {
      film.sutradara = String(body.sutradara).trim();
    }

    return NextResponse.json(
      { pesan: 'Data film berhasil diperbarui.', data: film },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/film/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarFilm = getSemuaFilm();
  const ada = daftarFilm.some((f) => f.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaFilm(daftarFilm.filter((f) => f.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Film dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
