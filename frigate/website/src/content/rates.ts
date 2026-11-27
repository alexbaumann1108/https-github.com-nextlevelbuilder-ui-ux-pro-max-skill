/** Trip rates, per trip. Confirmed by the owner. */
export const rates = [
  { hours: 4, name: "Half day", price: 550 },
  { hours: 6, name: "Three-quarter day", price: 850 },
  { hours: 8, name: "Full day", price: 1000 },
] as const;

export const formatPrice = (n: number) => `$${n.toLocaleString("en-US")}`;

export const lowestRate = Math.min(...rates.map((r) => r.price));
