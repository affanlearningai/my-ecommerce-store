export default function CartDrawer({
  isOpen,
  cart,
  cartCount,
  subtotal,
  deliveryFee,
  grandTotal,
  onClose,
  onQuantityChange,
  onRemove,
  onCheckoutOpen,
})
{
    if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <button aria-label="Close cart overlay" className="absolute inset-0 cursor-default" onClick={onClose} />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-stone-950 p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-stone-400">Your cart</p>
            <h3 className="mt-1 text-2xl font-semibold">
              {cartCount} item{cartCount === 1 ? "" : "s"}
            </h3>
          </div>
          <button onClick={onClose} className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white hover:text-stone-950">
            Close
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 items-center justify-center text-center text-stone-400">
            <div>
              <p className="text-lg text-stone-200">Your cart is empty.</p>
              <p className="mt-2 text-sm">Add products before pretending you have a store.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto py-6">
              {cart.map((item) => (
                <div key={item.cartKey} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <img src={item.image} alt={item.name} className="h-24 w-20 rounded-xl object-cover" />

                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <div>
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stone-500">Size {item.size}</p>
                        <p className="mt-2 text-sm text-stone-400">PKR {item.price.toLocaleString()}</p>
                      </div>
                      <button onClick={() => onRemove(item.cartKey)} className="h-fit text-xs text-stone-500 hover:text-white">
                        Remove
                      </button>
                    </div>

                    <div className="mt-auto flex items-center gap-3 pt-4">
                      <button onClick={() => onQuantityChange(item.cartKey, -1)} className="grid h-8 w-8 place-items-center rounded-full border border-white/10 hover:bg-white hover:text-stone-950">
                        −
                      </button>
                      <span className="w-6 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => onQuantityChange(item.cartKey, 1)} className="grid h-8 w-8 place-items-center rounded-full border border-white/10 hover:bg-white hover:text-stone-950">
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-5">
              <div className="space-y-2 text-sm text-stone-300">
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Delivery</span>
                  <span>{deliveryFee === 0 ? "Free" : `PKR ${deliveryFee.toLocaleString()}`}</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-2 text-base text-white">
                  <span>Total</span>
                  <span>PKR {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <button onClick={onCheckoutOpen} className="mt-5 w-full rounded-full bg-white px-5 py-3 font-medium text-stone-950 transition hover:bg-stone-200">
                Checkout on WhatsApp
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}