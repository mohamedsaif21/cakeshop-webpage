import type { MenuItemRecord } from "@/lib/menu/types";

export type PosSection =
  | "dashboard"
  | "menu"
  | "billing"
  | "orders"
  | "tables"
  | "customers"
  | "loyalty"
  | "settings";

export type PosSize = "half" | "full";
export type PosCategory = "all" | "brownies" | "blondies" | "cakes";
export type PaymentMethod = "UPI" | "Cash" | "Card" | "Unpaid";

export type PosProduct = MenuItemRecord;

export type BillLine = {
  key: string;
  productId: string;
  name: string;
  size: PosSize;
  unitPrice: number;
  qty: number;
  photo?: string;
};

export type PosOrderRecord = {
  id: string;
  createdAt: string;
  status: "charged" | "draft";
  tableLabel: string;
  payment: PaymentMethod;
  customerName: string;
  customerPhone: string;
  note: string;
  lines: BillLine[];
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
};

export const POS_ORDERS_KEY = "sdh-pos-orders-v1";
export const POS_DRAFT_KEY = "sdh-pos-active-bill-v1";
export const PAYMENT_METHODS: PaymentMethod[] = ["UPI", "Cash", "Card", "Unpaid"];
export const TABLE_OPTIONS = [
  "Takeaway",
  "Table 01",
  "Table 02",
  "Table 03",
  "Table 04",
  "Table 05",
  "Pre-Order",
];
