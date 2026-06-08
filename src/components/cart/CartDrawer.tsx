"use client";

import { useCart } from "@/components/cart/CartProvider";
import Bottle from "@/components/product/Bottle";

export default function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, removeItem, updateQty } =
    useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-40 bg-ink/30 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden
      />

      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-[420px] flex-col bg-paper shadow-2xl transition-transform duration-400 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping bag"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <p className="label">Your Bag</p>
          <button
            onClick={closeCart}
            className="label transition-opacity hover:opacity-60"
          >
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="font-display text-2xl">Your bag is empty.</p>
            <p className="text-sm text-muted">
              Discover the collection to begin.
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              {items.map((item) => (
                <div
                  key={`${item.handle}-${item.size}`}
                  className="flex gap-4 border-b border-line py-6"
                >
                  <div className="flex w-20 shrink-0 items-end justify-center">
                    <Bottle tone={item.tone} number={item.number} size="sm" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between">
                      <p className="font-display text-lg">{item.name}</p>
                      <p className="text-sm">£{item.price * item.qty}</p>
                    </div>
                    <p className="text-sm text-muted">{item.size}</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center gap-3 border border-line px-3 py-1">
                        <button
                          onClick={() =>
                            updateQty(item.handle, item.size, item.qty - 1)
                          }
                          className="text-ink-soft hover:text-ink"
                          aria-label="Decrease quantity"
                        >
                          –
                        </button>
                        <span className="text-sm">{item.qty}</span>
                        <button
                          onClick={() =>
                            updateQty(item.handle, item.size, item.qty + 1)
                          }
                          className="text-ink-soft hover:text-ink"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.handle, item.size)}
                        className="text-xs text-muted underline-offset-4 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-line px-6 py-6">
              <div className="flex justify-between">
                <span className="label">Subtotal</span>
                <span className="font-display text-xl">£{subtotal}</span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Complimentary delivery on all orders.
              </p>
              <button
                onClick={() =>
                  alert(
                    "Demo only — this is where Shopify's secure checkout takes over.",
                  )
                }
                className="label mt-5 w-full bg-ink py-4 text-paper transition-opacity hover:opacity-85"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
