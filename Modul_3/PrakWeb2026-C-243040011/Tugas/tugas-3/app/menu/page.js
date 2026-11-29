// app/menu/page.js
import { daftarMenu } from '@/data/menu';
import FilterMenu from '@/components/FilterMenu';

export default function KatalogMenuPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
          Katalog Menu Kofie Boy
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Pilih kategori atau klik salah satu menu di bawah untuk melihat rincian bahan, kalori, dan memesan porsi.
        </p>
      </div>

      {/* Komponen Filter Kategori dan Grid Menu (Client Component) */}
      <FilterMenu daftarMenu={daftarMenu} />
    </div>
  );
}
