"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { useCart } from "@/components/cart/CartProvider";

export default function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [sizeIndex, setSizeIndex] = useState(0);
  const [qty, setQty] = useState(1);

  const size = product.sizes[sizeIndex];

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="font-display text-3xl">£{size.price}</p>
        <p className="label text-muted">{product.family}</p>
      </div>

      {/* Size selector */}
      <div className="mt-8">
        <p className="label text-muted">Size</p>
        <div className="mt-3 flex gap-3">
          {product.sizes.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setSizeIndex(i)}
              className={`label border px-5 py-3 transition-colors ${
                i === sizeIndex
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-ink hover:border-ink"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="mt-8">
        <p className="label text-muted">Quantity</p>
        <div className="mt-3 flex w-fit items-center gap-5 border border-line px-4 py-3">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="text-ink-soft hover:text-ink"
            aria-label="Decrease quantity"
          >
            –
          </button>
          <span className="w-4 text-center">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="text-ink-soft hover:text-ink"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <button
        onClick={() =>
          addItem({
            handle: product.handle,
            name: product.name,
            number: product.number,
            tone: product.tone,
            size: size.label,
            price: size.price,
            qty,
          })
        }
        className="label mt-10 w-full bg-ink py-4 text-paper transition-opacity hover:opacity-85"
      >
        Add to Bag — £{size.price * qty}
      </button>
      <p className="mt-4 text-center text-xs text-muted">
        Complimentary delivery · Dispatched from London
      </p>
    </div>
  );
}
