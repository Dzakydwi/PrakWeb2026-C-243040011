import { createNote, deleteNote, getNotes, updateNote } from "./actions";

const CATEGORIES = ["Umum", "Kuliah", "Pribadi"] as const;

const CATEGORY_BADGE: Record<string, string> = {
  Kuliah: "bg-blue-50 text-blue-700 border-blue-200",
  Pribadi: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Umum: "bg-gray-100 text-gray-700 border-gray-200",
};

export default async function HomePage() {
  const notes = await getNotes();

  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold text-gray-900">
        Catatan Praktikum (Next.js + Prisma + Supabase)
      </h1>

      {/* FORMULIR CREATE (TAMBAH CATATAN BARU) */}
      <form
        action={createNote}
        className="space-y-3 bg-white border border-gray-200 p-4 rounded"
      >
        <h2 className="font-semibold text-sm text-gray-900">
          Tambah Catatan Baru
        </h2>
        <input
          name="title"
          placeholder="Judul catatan..."
          required
          className="w-full border border-gray-300 bg-white text-gray-900 p-2 rounded text-sm"
        />
        <select
          name="category"
          defaultValue="Umum"
          className="w-full border border-gray-300 bg-white text-gray-900 p-2 rounded text-sm"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <textarea
          name="content"
          placeholder="Tulis isi catatan di sini..."
          required
          className="w-full border border-gray-300 bg-white text-gray-900 p-2 rounded text-sm"
        />
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm cursor-pointer"
        >
          Simpan Catatan
        </button>
      </form>

      {/* DAFTAR READ, UPDATE, & DELETE */}
      <section className="space-y-3">
        <h2 className="font-semibold text-sm text-gray-900">
          Daftar Catatan Tersimpan ({notes.length})
        </h2>

        {notes.length === 0 ? (
          <p className="text-sm text-gray-500">
            Belum ada catatan di database.
          </p>
        ) : (
          notes.map((note) => {
            const badgeClass =
              CATEGORY_BADGE[note.category] ?? CATEGORY_BADGE.Umum;

            return (
              <div
                key={note.id}
                className="bg-white border border-gray-200 p-4 rounded space-y-2"
              >
                <span
                  className={`inline-block text-xs font-medium px-2 py-0.5 rounded border ${badgeClass}`}
                >
                  {note.category}
                </span>

                {/* FORMULIR UPDATE (UBAH CATATAN) */}
                <form
                  id={`update-${note.id}`}
                  action={updateNote}
                  className="space-y-2"
                >
                  <input type="hidden" name="id" value={note.id} />
                  <input
                    name="title"
                    defaultValue={note.title}
                    className="w-full font-semibold text-gray-900 border-b border-gray-200 pb-1 text-sm focus:outline-none"
                  />
                  <textarea
                    name="content"
                    defaultValue={note.content}
                    className="w-full text-sm text-gray-800 border border-gray-200 p-2 rounded focus:outline-none"
                  />
                </form>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    form={`update-${note.id}`}
                    className="bg-blue-600 text-white px-3 py-1 rounded text-xs cursor-pointer"
                  >
                    Simpan Perubahan
                  </button>

                  {/* FORMULIR DELETE (HAPUS CATATAN) */}
                  <form action={deleteNote}>
                    <input type="hidden" name="id" value={note.id} />
                    <button
                      type="submit"
                      className="text-red-600 text-xs underline cursor-pointer"
                    >
                      Hapus Catatan
                    </button>
                  </form>
                </div>
              </div>
            );
          })
        )}
      </section>
    </main>
  );
}
