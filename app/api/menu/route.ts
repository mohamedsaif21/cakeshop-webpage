import { NextResponse } from "next/server";
import { mutateMenu, readMenu } from "@/lib/menu/store";
import { MenuValidationError, normalizeMenuInput, normalizeMenuPatch, slugify } from "@/lib/menu/validation";
import type { MenuItemRecord } from "@/lib/menu/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function failure(error: unknown) {
  if (error instanceof MenuValidationError) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ error: "The menu could not be saved right now." }, { status: 500 });
}

export async function GET(request: Request) {
  try {
    const activeOnly = new URL(request.url).searchParams.get("active") === "1";
    const items = await readMenu();
    return NextResponse.json({ items: activeOnly ? items.filter((item) => item.active) : items });
  } catch {
    return NextResponse.json({ error: "The menu could not be loaded." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const input = normalizeMenuInput(await request.json());
    const now = new Date().toISOString();

    const created = await mutateMenu((items) => {
      const base = slugify(input.name) || "dish";
      let id = base;
      let suffix = 2;
      while (items.some((item) => item.id === id)) {
        id = `${base}-${suffix}`;
        suffix += 1;
      }

      const item: MenuItemRecord = {
        ...input,
        id,
        shortDesc: input.shortDesc ?? `${input.name}, freshly baked by Shafa's Dessert House.`,
        about: input.about ?? `${input.name}, handcrafted in small batches and baked fresh on pre-order.`,
        halfLabel: input.halfLabel ?? (input.cat === "cakes" ? "Half Portion" : "Half Box · 6 pcs"),
        fullLabel: input.fullLabel ?? (input.cat === "cakes" ? "Full Portion" : "Full Box · 12 pcs"),
        active: input.active ?? true,
        createdAt: now,
        updatedAt: now,
      };

      return { next: [...items, item], result: item };
    });

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (error) {
    return failure(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as { id?: unknown; patch?: unknown };
    if (typeof body.id !== "string" || !body.id.trim()) {
      throw new MenuValidationError("Choose a dish to update.");
    }

    const id = body.id.trim();
    const patch = normalizeMenuPatch(body.patch);
    const now = new Date().toISOString();

    const updated = await mutateMenu((items) => {
      const existing = items.find((item) => item.id === id);
      if (!existing) throw new MenuValidationError("That dish is no longer on the menu.");

      const item: MenuItemRecord = { ...existing, ...patch, updatedAt: now };
      const next = items.map((entry) => (entry.id === id ? item : entry));
      return { next, result: item };
    });

    return NextResponse.json({ item: updated });
  } catch (error) {
    return failure(error);
  }
}
