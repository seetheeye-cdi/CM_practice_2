"use client";

import CartItemList from "@/components/cart/CartItemList";
import CartSummary from "@/components/cart/CartSummary";
import { CartProvider, useCart } from "@/context/CartContext";

function CartContent() {
  const { totalItemsCount } = useCart();
  return (
    <div className="mx-auto max-w-6xl w-full p-4 sm:p-6">
      <h1 className="text-2xl font-semibold mb-1">장바구니</h1>
      <p className="text-sm text-black/60 dark:text-white/60 mb-5">
        총 {totalItemsCount}개의 상품이 담겨있습니다.
      </p>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          <CartItemList />
        </div>
        <div className="lg:w-[380px]">
          <CartSummary />
        </div>
      </div>
    </div>
  );
}

export default function CartPage() {
  return (
    <CartProvider>
      <CartContent />
    </CartProvider>
  );
}


