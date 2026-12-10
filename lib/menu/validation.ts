import type { MenuCategory, MenuItemInput, MenuItemPatch } from "./types";

export class MenuValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MenuValidationError";
  }
}

const CATEGORIES: MenuCategory[] = ["brownies", "cakes"];

function text(value: unknown, field: string, max: number, fallback = ""): string {
  if (value === undefined || value === null) return fallback;
  if (typeof value !== "string") throw new MenuValidationError(`${field} must be text.`);
  const trimmed = value.trim();
  if (trimmed.length > max) throw new MenuValidationError(`${field} is too long.`);
  return trimmed;
}

function price(value: unknown, field: string): number {
  const parsed = typeof value === "string" ? Number(value) : value;
  if (typeof parsed !== "number" || !Number.isFinite(parsed) || parsed <= 0) {
    throw new MenuValidationError(`${field} must be a price greater than 0.`);
  }
  return Math.round(parsed * 100) / 100;
}

function category(value: unknown): MenuCategory {
  if (typeof value !== "string" || !CATEGORIES.includes(value as MenuCategory)) {
    throw new MenuValidationError("Choose Brownies or Cakes as the category.");
  }
  return value as MenuCategory;
}

function optionalBoolean(value: unknown, field: string): boolean | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== "boolean") throw new MenuValidationError(`${field} must be true or false.`);
  return value;
}

function photoUrl(value: unknown): string | undefined {
  const photo = text(value, "Photo", 400);
  if (!photo) return undefined;
  if (photo.startsWith("/") && !photo.startsWith("//")) return photo;

  try {
    const url = new URL(photo);
    if (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.hostname.endsWith(".public.blob.vercel-storage.com")
    ) {
      return photo;
    }
  } catch {
    throw new MenuValidationError("Photo must be a local path or a Vercel Blob image URL.");
  }

  throw new MenuValidationError("Photo must be a local path or a Vercel Blob image URL.");
}

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export function normalizeMenuInput(raw: unknown): MenuItemInput {
  if (!raw || typeof raw !== "object") throw new MenuValidationError("Dish details are missing.");
  const value = raw as Record<string, unknown>;
  const cat = category(value.cat);
  const name = text(value.name, "Dish name", 120);
  if (!name) throw new MenuValidationError("Dish name is required.");

  const halfLabel = text(
    value.halfLabel,
    "Half label",
    80,
    cat === "cakes" ? "Half Portion" : "Half Box · 6 pcs"
  );
  const fullLabel = text(
    value.fullLabel,
    "Full label",
    80,
    cat === "cakes" ? "Full Portion" : "Full Box · 12 pcs"
  );

  return {
    name,
    cat,
    isBlondie: optionalBoolean(value.isBlondie, "Blondie") ?? false,
    half: price(value.half, "Half price"),
    full: price(value.full, "Full price"),
    badge: text(value.badge, "Badge", 40) || undefined,
    shortDesc: text(value.shortDesc, "Short description", 300) || `${name}, freshly baked by Shafa's Dessert House.`,
    about: text(value.about, "Description", 900) || `${name}, handcrafted in small batches and baked fresh on pre-order.`,
    halfLabel,
    fullLabel,
    photo: photoUrl(value.photo),
    active: optionalBoolean(value.active, "Visibility") ?? true,
  };
}

export function normalizeMenuPatch(raw: unknown): MenuItemPatch {
  if (!raw || typeof raw !== "object") throw new MenuValidationError("Menu update is missing.");
  const value = raw as Record<string, unknown>;
  const patch: MenuItemPatch = {};

  if ("name" in value) {
    patch.name = text(value.name, "Dish name", 120);
    if (!patch.name) throw new MenuValidationError("Dish name cannot be empty.");
  }
  if ("cat" in value) patch.cat = category(value.cat);
  if ("half" in value) patch.half = price(value.half, "Half price");
  if ("full" in value) patch.full = price(value.full, "Full price");
  if ("badge" in value) patch.badge = text(value.badge, "Badge", 40) || undefined;
  if ("shortDesc" in value) patch.shortDesc = text(value.shortDesc, "Short description", 300);
  if ("about" in value) patch.about = text(value.about, "Description", 900);
  if ("halfLabel" in value) patch.halfLabel = text(value.halfLabel, "Half label", 80);
  if ("fullLabel" in value) patch.fullLabel = text(value.fullLabel, "Full label", 80);
  if ("photo" in value) patch.photo = photoUrl(value.photo);
  if ("isBlondie" in value) patch.isBlondie = optionalBoolean(value.isBlondie, "Blondie");
  if ("popular" in value) patch.popular = optionalBoolean(value.popular, "Popular");
  if ("active" in value) patch.active = optionalBoolean(value.active, "Visibility");

  if (Object.keys(patch).length === 0) throw new MenuValidationError("No menu changes were sent.");
  return patch;
}
