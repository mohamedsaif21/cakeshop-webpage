export type MenuCategory = "brownies" | "cakes";

export type MenuItemRecord = {
  id: string;
  name: string;
  cat: MenuCategory;
  isBlondie?: boolean;
  popular?: boolean;
  half: number;
  full: number;
  badge?: string;
  shortDesc: string;
  about: string;
  halfLabel: string;
  fullLabel: string;
  photo?: string;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type MenuItemInput = {
  name: string;
  cat: MenuCategory;
  isBlondie?: boolean;
  half: number;
  full: number;
  badge?: string;
  shortDesc?: string;
  about?: string;
  halfLabel?: string;
  fullLabel?: string;
  photo?: string;
  active?: boolean;
};

export type MenuItemPatch = Partial<
  Pick<
    MenuItemRecord,
    | "name"
    | "cat"
    | "isBlondie"
    | "popular"
    | "half"
    | "full"
    | "badge"
    | "shortDesc"
    | "about"
    | "halfLabel"
    | "fullLabel"
    | "photo"
    | "active"
  >
>;
