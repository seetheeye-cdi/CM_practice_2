"use client";

import CartItem from "@/components/cart/CartItem";
import { useCart } from "@/context/CartContext";

export default function CartItemList() {
  const {
    items,
    selectedIds,
    selectedCount,
    totalItemsCount,
    isAllSelected,
    toggleSelectAll,
    toggleSelect,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <section className="w-full">
      <div className="flex items-center gap-3 px-2 py-3 border-b border-black/10 dark:border-white/10">
        <input
          aria-label="select-all"
          type="checkbox"
          className="size-4 accent-black dark:accent-white"
          checked={isAllSelected}
          onChange={toggleSelectAll}
          ref={(el) => {
            if (el) {
              // 일부 선택 상태 표현
              el.indeterminate = !isAllSelected && selectedCount > 0;
            }
          }}
        />
        <span className="text-sm">
          전체 선택 ({selectedCount}/{totalItemsCount})
        </span>
      </div>

      <ul className="divide-y divide-black/10 dark:divide-white/10">
        {items.map((item) => {
          const selected = selectedIds.has(item.id);
          return (
            <CartItem
              key={item.id}
              item={item}
              selected={selected}
              onToggle={() => toggleSelect(item.id)}
              onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
              onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
              onRemove={() => removeItem(item.id)}
            />
          );
        })}
      </ul>
    </section>
  );
}


