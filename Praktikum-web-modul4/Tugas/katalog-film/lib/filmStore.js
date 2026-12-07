const dataAwal = [
  {
    id: 1,
    judul: 'Interstellar',
    sutradara: 'Christopher Nolan',
    genre: 'Sci-Fi',
    tahun: 2014,
    rating: 8.7,
    sudahDitonton: true,
  },
  {
    id: 2,
    judul: 'Spirited Away',
    sutradara: 'Hayao Miyazaki',
    genre: 'Animasi',
    tahun: 2001,
    rating: 8.6,
    sudahDitonton: true,
  },
  {
    id: 3,
    judul: 'Parasite',
    sutradara: 'Bong Joon-ho',
    genre: 'Drama',
    tahun: 2019,
    rating: 8.5,
    sudahDitonton: false,
  },
  {
    id: 4,
    judul: 'Spider-Man: Into the Spider-Verse',
    sutradara: 'Bob Persichetti',
    genre: 'Aksi',
    tahun: 2018,
    rating: 8.4,
    sudahDitonton: false,
  },
];

if (!globalThis.daftarFilmStore) {
  globalThis.daftarFilmStore = [...dataAwal];
}

export function getSemuaFilm() {
  return globalThis.daftarFilmStore;
}

export function setSemuaFilm(daftarBaru) {
  globalThis.daftarFilmStore = daftarBaru;
}
