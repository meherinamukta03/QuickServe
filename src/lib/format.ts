export function formatPrice(price?: number): string {
  if (typeof price !== "number" || !Number.isFinite(price)) {
    return "Price on request";
  }

  return `৳${new Intl.NumberFormat("en-BD").format(price)}`;
}
