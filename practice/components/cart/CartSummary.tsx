"use client";

import { useCart } from "@/context/CartContext";
import {
  FREE_SHIPPING_THRESHOLD,
  formatCurrencyKRW,
} from "@/utils/cart";

type Props = {
  onCheckout?: () => void;
};

export default function CartSummary({ onCheckout }: Props) {
  const { subtotal, shipping, grandTotal, remaining, selectedCount } = useCart();

  const isDisabled = selectedCount === 0;

  return (
    <aside className="w-full sm:w-[360px] lg:w-[380px] border border-black/10 dark:border-white/10 rounded-xl p-5 bg-black/[.03] dark:bg-white/[.03]">
      <h2 className="text-lg font-semibold mb-4">주문 요약</h2>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>상품 금액</span>
          <span>{formatCurrencyKRW(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>배송비</span>
          <span>{formatCurrencyKRW(shipping)}</span>
        </div>
        <div className="pt-2 text-xs text-blue-600 dark:text-blue-400">
          {remaining > 0 ? (
            <span>
              {formatCurrencyKRW(remaining).replace("원", "")} 더 구매하시면 무료배송입니다!
            </span>
          ) : (
            <span>무료배송 적용됩니다!</span>
          )}
        </div>
      </div>

      <div className="h-px bg-black/10 dark:bg-white/10 my-4" />

      <div className="flex justify-between items-center mb-4">
        <span className="text-base sm:text-lg font-medium">총 결제 금액</span>
        <span className="text-xl sm:text-2xl font-semibold">
          {formatCurrencyKRW(grandTotal)}
        </span>
      </div>

      <button
        className="w-full h-12 rounded-lg font-medium disabled:bg-black/20 disabled:text-black/50 dark:disabled:bg-white/20 dark:disabled:text-white/50 bg-black text-white hover:bg-black/90 transition-colors"
        disabled={isDisabled}
        onClick={() => onCheckout?.()}
      >
        {isDisabled ? "상품을 선택해주세요" : "주문하기"}
      </button>

      <p className="sr-only">무료배송 임계값은 {FREE_SHIPPING_THRESHOLD.toLocaleString()}원입니다.</p>
    </aside>
  );
}


