import { Prisma } from "@/generated/prisma/client";
import { getPrismaClient } from "@/lib/prisma";
import { MenuValidationError, slugify } from "./validation";
import type { MenuItemInput, MenuItemPatch, MenuItemRecord } from "./types";

function toMenuItemRecord(item: Prisma.MenuItemGetPayload<object>): MenuItemRecord {
  return {
    id: item.id,
    name: item.name,
    cat: item.cat,
    isBlondie: item.isBlondie,
    popular: item.popular,
    half: Number(item.half),
    full: Number(item.full),
    badge: item.badge ?? undefined,
    shortDesc: item.shortDesc,
    about: item.about,
    halfLabel: item.halfLabel,
    fullLabel: item.fullLabel,
    photo: item.photo ?? undefined,
    active: item.active,
    createdAt: item.createdAt.toISOString(),
    updatedAt: item.updatedAt.toISOString(),
  };
}

function hasPrismaCode(error: unknown, code: string): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === code
  );
}

export async function readMenu(): Promise<MenuItemRecord[]> {
  const items = await getPrismaClient().menuItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return items.map(toMenuItemRecord);
}

export async function createMenuItem(input: MenuItemInput): Promise<MenuItemRecord> {
  const prisma = getPrismaClient();
  const latest = await prisma.menuItem.aggregate({ _max: { sortOrder: true } });
  const sortOrder = (latest._max.sortOrder ?? -1) + 1;
  const baseId = slugify(input.name) || "dish";

  for (let suffix = 1; ; suffix += 1) {
    const id = suffix === 1 ? baseId : `${baseId}-${suffix}`;
    try {
      const item = await prisma.menuItem.create({
        data: {
          id,
          name: input.name,
          cat: input.cat,
          isBlondie: input.isBlondie ?? false,
          popular: false,
          half: input.half,
          full: input.full,
          badge: input.badge ?? null,
          shortDesc: input.shortDesc ?? `${input.name}, freshly baked by Shafa's Dessert House.`,
          about: input.about ?? `${input.name}, handcrafted in small batches and baked fresh on pre-order.`,
          halfLabel: input.halfLabel ?? (input.cat === "cakes" ? "Half Portion" : "Half Box · 6 pcs"),
          fullLabel: input.fullLabel ?? (input.cat === "cakes" ? "Full Portion" : "Full Box · 12 pcs"),
          photo: input.photo ?? null,
          active: input.active ?? true,
          sortOrder,
        },
      });
      return toMenuItemRecord(item);
    } catch (error) {
      if (!hasPrismaCode(error, "P2002")) throw error;
    }
  }
}

export async function updateMenuItem(
  id: string,
  patch: MenuItemPatch
): Promise<MenuItemRecord> {
  const data: Prisma.MenuItemUpdateInput = { ...patch };
  if ("badge" in patch && patch.badge === undefined) data.badge = null;
  if ("photo" in patch && patch.photo === undefined) data.photo = null;

  try {
    const item = await getPrismaClient().menuItem.update({ where: { id }, data });
    return toMenuItemRecord(item);
  } catch (error) {
    if (hasPrismaCode(error, "P2025")) {
      throw new MenuValidationError("That dish is no longer on the menu.");
    }
    throw error;
  }
}
