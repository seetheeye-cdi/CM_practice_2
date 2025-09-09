"use client";

import Image from "next/image";
import { CartProduct } from "@/types/cart";
import { formatCurrencyKRW, calculateItemTotal } from "@/utils/cart";

type Props = {
  item: CartProduct;
  selected: boolean;
  onToggle: () => void;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

export default function CartItem({
  item,
  selected,
  onToggle,
  onIncrease,
  onDecrease,
  onRemove,
}: Props) {
  const itemTotal = calculateItemTotal(item);

  return (
    <li className="w-full border-b border-black/10 dark:border-white/10 py-4">
      <div className="flex items-center gap-4">
        <input
          aria-label="select-item"
          type="checkbox"
          className="size-4 accent-black dark:accent-white"
          checked={selected}
          onChange={onToggle}
        />
        <div className="relative size-16 rounded bg-black/5 dark:bg-white/10 overflow-hidden">
          <Image src={item.image} alt={item.name} fill sizes="64px" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm sm:text-base truncate">{item.name}</p>
          <p className="text-xs sm:text-sm text-black/60 dark:text-white/60">
            {formatCurrencyKRW(item.price)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-label="decrease"
            className="size-8 rounded border border-black/15 dark:border-white/20 disabled:opacity-40"
            onClick={onDecrease}
            disabled={item.quantity <= 1}
          >
            −
          </button>
          <span className="w-6 text-center select-none">{item.quantity}</span>
          <button
            aria-label="increase"
            className="size-8 rounded border border-black/15 dark:border-white/20"
            onClick={onIncrease}
          >
            +
          </button>
        </div>
        <div className="w-28 text-right font-medium">
          {formatCurrencyKRW(itemTotal)}
        </div>
        <button
          aria-label="remove"
          className="ml-2 text-red-500 hover:text-red-600"
          onClick={onRemove}
          title="삭제"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}


