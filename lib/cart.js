import { cookies } from "next/headers";
import { getProduct } from "./products";

export const CART_COOKIE = "rrss_cart";
export const ORDER_COOKIE = "rrss_last_order";

export function readCartFromCookies() {
  const c = cookies().get(CART_COOKIE);
  if (!c) return [];
  try {
    const parsed = JSON.parse(c.value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getCartItemCount() {
  return readCartFromCookies().reduce((sum, i) => sum + (i.qty || 0), 0);
}

export function getCartLineItems() {
  return readCartFromCookies()
    .map((entry) => {
      const product = getProduct(entry.slug);
      if (!product) return null;
      const qty = Math.max(1, parseInt(entry.qty, 10) || 1);
      return {
        slug: entry.slug,
        qty,
        product,
        lineTotal: product.price * qty,
      };
    })
    .filter(Boolean);
}

export function getCartSubtotal() {
  return getCartLineItems().reduce((sum, li) => sum + li.lineTotal, 0);
}

export function getShippingEstimate(subtotal) {
  if (subtotal === 0) return 0;
  return subtotal >= 150 ? 0 : 8.5;
}

export function getCartTotals() {
  const lineItems = getCartLineItems();
  const subtotal = lineItems.reduce((sum, li) => sum + li.lineTotal, 0);
  const shipping = getShippingEstimate(subtotal);
  const tax = subtotal * 0.0825;
  const total = subtotal + shipping + tax;
  return { lineItems, subtotal, shipping, tax, total };
}

export function readLastOrder() {
  const c = cookies().get(ORDER_COOKIE);
  if (!c) return null;
  try {
    return JSON.parse(c.value);
  } catch {
    return null;
  }
}
