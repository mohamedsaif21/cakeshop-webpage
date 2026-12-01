import { promises as fs } from "node:fs";
import path from "node:path";
import type { MenuItemRecord } from "./types";

const MENU_PATH = path.join(process.cwd(), "data", "menu.json");

let readWriteQueue: Promise<unknown> = Promise.resolve();

export async function readMenu(): Promise<MenuItemRecord[]> {
  const raw = await fs.readFile(MENU_PATH, "utf8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error("Menu data is not a list.");
  return parsed as MenuItemRecord[];
}

async function writeMenu(items: MenuItemRecord[]): Promise<void> {
  await fs.mkdir(path.dirname(MENU_PATH), { recursive: true });
  await fs.writeFile(MENU_PATH, `${JSON.stringify(items, null, 2)}\n`, "utf8");
}

export function mutateMenu<T>(
  mutator: (items: MenuItemRecord[]) => { next: MenuItemRecord[]; result: T }
): Promise<T> {
  const run = readWriteQueue.then(async () => {
    const items = await readMenu();
    const { next, result } = mutator(items);
    await writeMenu(next);
    return result;
  });

  readWriteQueue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}
