import { prisma } from "@/lib/prisma";

export const postInclude = {
  categories: { select: { category: { select: { id: true, name: true } } } },
} as const;

export type Category = { id: string; name: string };
export type Post = {
  id: string;
  title: string;
  content: string;
  coverImageURL: string;
  createdAt: string;
  updatedAt: string;
  categories: { category: Category }[];
};

export function parsePost(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const body = value as Record<string, unknown>;
  if (typeof body.title !== "string" || !body.title.trim() || body.title.length > 120 ||
      typeof body.content !== "string" || !body.content.trim() ||
      typeof body.coverImageURL !== "string" || !body.coverImageURL.trim() ||
      !Array.isArray(body.categoryIds) ||
      !body.categoryIds.every((id: unknown) => typeof id === "string" && id.length > 0) ||
      new Set(body.categoryIds).size !== body.categoryIds.length) return null;
  const url = body.coverImageURL.trim();
  if (!/^\/covers\/[a-z-]+\.svg$/.test(url)) {
    try {
      const parsed = new URL(url);
      if (!["https:", "http:"].includes(parsed.protocol)) return null;
    } catch { return null; }
  }
  return { title: body.title.trim(), content: body.content.trim(), coverImageURL: url,
    categoryIds: body.categoryIds as string[] };
}

export async function categoriesExist(ids: string[]) {
  return (await prisma.category.count({ where: { id: { in: ids } } })) === ids.length;
}

