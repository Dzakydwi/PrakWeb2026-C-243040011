"use server";

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

function resolveDefaultPoster(title: string): string | null {
  const normalized = title.toLowerCase();
  if (normalized.includes("3726")) return "/posters/3726-mdpl.jpg";
  if (normalized.includes("conjuring")) return "/posters/the-conjuring.jpg";
  if (normalized.includes("avengers") || normalized.includes("doomsday")) {
    return "/posters/avengers-doomsday.jpg";
  }
  return null;
}

async function saveUploadedPoster(file: FormDataEntryValue | null): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0) return null;

  const ext = path.extname(file.name) || ".jpg";
  const baseName = path
    .basename(file.name, ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-")
    .slice(0, 40);
  const fileName = `${Date.now()}-${baseName || "poster"}${ext}`;
  const uploadDir = path.join(process.cwd(), "public", "posters");

  await mkdir(uploadDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(uploadDir, fileName), buffer);

  return `/posters/${fileName}`;
}

async function parseWatchlistFields(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const type = String(formData.get("type") || "Film").trim();
  const status = String(formData.get("status") || "Belum Ditonton").trim();
  const rawRating = String(formData.get("rating") || "").trim();
  const parsedRating = rawRating ? Number(rawRating) : null;
  const rating =
    parsedRating !== null && !Number.isNaN(parsedRating)
      ? Math.min(10, Math.max(1, parsedRating))
      : null;

  const uploadedPoster = await saveUploadedPoster(formData.get("posterFile"));
  const selectedPoster = String(formData.get("posterUrl") || "").trim();
  const posterUrl =
    uploadedPoster || selectedPoster || resolveDefaultPoster(title);
  const isFavorite = formData.get("isFavorite") === "on";

  return { title, type, status, rating, posterUrl, isFavorite };
}

// 1. READ & SEARCH: Mengambil daftar watchlist (mendukung pencarian dengan `contains`)
export async function getWatchlist(query?: string) {
  const keyword = query?.trim();

  return await prisma.watchlist.findMany({
    where: keyword
      ? {
          title: {
            contains: keyword,
            mode: "insensitive",
          },
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

// 2. CREATE: Menambahkan film/series baru ke Watchlist
export async function createWatchlist(formData: FormData) {
  const data = await parseWatchlistFields(formData);
  if (!data.title) return;

  await prisma.watchlist.create({ data });
  revalidatePath("/");
}

// 3. UPDATE: Memperbarui data film/series berdasarkan ID
export async function updateWatchlist(formData: FormData) {
  const id = Number(formData.get("id"));
  const data = await parseWatchlistFields(formData);
  if (!id || !data.title) return;

  await prisma.watchlist.update({
    where: { id },
    data,
  });
  revalidatePath("/");
}

// 4. DELETE: Menghapus film/series dari Watchlist berdasarkan ID
export async function deleteWatchlist(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.watchlist.delete({
    where: { id },
  });
  revalidatePath("/");
}
