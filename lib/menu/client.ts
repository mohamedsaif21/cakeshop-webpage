import type { MenuItemInput, MenuItemPatch, MenuItemRecord } from "./types";
import { upload } from "@vercel/blob/client";

async function errorMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: unknown };
    if (typeof data.error === "string" && data.error.trim()) return data.error;
  } catch {}
  return `Request failed (${response.status}).`;
}

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) throw new Error(await errorMessage(response));
  return (await response.json()) as T;
}

export async function fetchMenu(activeOnly = false): Promise<MenuItemRecord[]> {
  const response = await fetch(`/api/menu${activeOnly ? "?active=1" : ""}`, {
    cache: "no-store",
  });
  const data = await readJson<{ items?: MenuItemRecord[] }>(response);
  return Array.isArray(data.items) ? data.items : [];
}

export async function createMenuItem(input: MenuItemInput): Promise<MenuItemRecord> {
  const response = await fetch("/api/menu", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await readJson<{ item?: MenuItemRecord }>(response);
  if (!data.item) throw new Error("The dish was saved but the response was incomplete.");
  return data.item;
}

export async function updateMenuItem(
  id: string,
  patch: MenuItemPatch
): Promise<MenuItemRecord> {
  const response = await fetch("/api/menu", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, patch }),
  });
  const data = await readJson<{ item?: MenuItemRecord }>(response);
  if (!data.item) throw new Error("The dish was updated but the response was incomplete.");
  return data.item;
}

export async function uploadMenuPhoto(file: File): Promise<string> {
  const blob = await upload(file.name, file, {
    access: "public",
    handleUploadUrl: "/api/menu/photo",
  });
  return blob.url;
}
