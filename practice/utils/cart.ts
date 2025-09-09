import { CartProduct } from "@/types/cart";

export const FREE_SHIPPING_THRESHOLD = 50000; // 5만원
export const SHIPPING_FEE = 3000; // 3천원

export function formatCurrencyKRW(value: number): string {
  return new Intl.NumberFormat("ko-KR").format(Math.max(0, Math.trunc(value))) + "원";
}

export function calculateItemTotal(item: CartProduct): number {
  return item.price * item.quantity;
}

export function calculateSubtotal(selectedItems: CartProduct[]): number {
  return selectedItems.reduce((sum, item) => sum + calculateItemTotal(item), 0);
}

export function calculateShipping(subtotal: number): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return selectedHasAny(subtotal) ? SHIPPING_FEE : SHIPPING_FEE; // 선택이 없어도 기본 3,000원 표기 요구사항
}

// 장바구니 요약이 "선택 없음"일 때도 배송비 3,000원 노출 요구를 만족하기 위한 헬퍼
function selectedHasAny(subtotal: number): boolean {
  return subtotal > 0;
}

export function remainingForFreeShipping(subtotal: number): number {
  return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
}

export function calculateGrandTotal(subtotal: number): number {
  return subtotal + calculateShipping(subtotal);
}


