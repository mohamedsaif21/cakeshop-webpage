import rawMenu from "@/data/menu.json";
import type { MenuItemRecord } from "./types";

export const SEED_MENU = rawMenu.filter((item) => item.id !== "test") as unknown as MenuItemRecord[];
