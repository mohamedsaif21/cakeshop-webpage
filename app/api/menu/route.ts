import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createMenuItem, readMenu, updateMenuItem } from "@/lib/menu/store";
import { MenuValidationError, normalizeMenuInput, normalizeMenuPatch } from "@/lib/menu/validation";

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
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Sign in as the bakery owner to manage the menu." }, { status: 401 });
    }
    const input = normalizeMenuInput(await request.json());
    const created = await createMenuItem(input);

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (error) {
    return failure(error);
  }
}

export async function PATCH(request: Request) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Sign in as the bakery owner to manage the menu." }, { status: 401 });
    }
    const body = (await request.json()) as { id?: unknown; patch?: unknown };
    if (typeof body.id !== "string" || !body.id.trim()) {
      throw new MenuValidationError("Choose a dish to update.");
    }

    const id = body.id.trim();
    const patch = normalizeMenuPatch(body.patch);
    const updated = await updateMenuItem(id, patch);

    return NextResponse.json({ item: updated });
  } catch (error) {
    return failure(error);
  }
}
