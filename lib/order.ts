import type { Product } from "./types";

export type OrderLine = { product: Product; qty: number };

export function lineTotalCents(line: OrderLine) {
  return line.product.priceCents * line.qty;
}

export function subtotalCents(lines: OrderLine[]) {
  return lines.reduce((acc, l) => acc + lineTotalCents(l), 0);
}

export function hasWeightItems(lines: OrderLine[]) {
  return lines.some((l) => l.product.saleType === "weight");
}
