import { WHATSAPP_NUMBER, createWhatsAppOrderMessage } from "@/lib/order";

export default function CheckoutModal({
  isOpen,
  cart,
  subtotal,
  deliveryFee,
  grandTotal,
  customer,
  updateCustomer,
  onClose,
}) {
  if (!isOpen) return null;

  const isCheckoutValid =
    cart.length > 0 &&
    customer.name.trim() &&
    customer.phone.trim() &&
    customer.city.trim() &&
    customer.address.trim();

  const whatsappMessage = createWhatsAppOrderMessage({
    cart,
    subtotal,
    deliveryFee,
    grandTotal,
    customer,
  });
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 px-4 py-8 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-stone-950 p-6 shadow-2xl md:p-8">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-stone-400">Checkout</p>
            <h3 className="mt-2 text-3xl font-semibold">Confirm order details</h3>
            <p className="mt-2 text-sm text-stone-400">This sends the full order to WhatsApp. No payment gateway needed yet.</p>
          </div>
          <button onClick={onClose} className="w-fit rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white hover:text-stone-950">
            Close
          </button>
        </div>
        <div className="grid gap-8 py-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm text-stone-300">Full name *</span>
                <input value={customer.name} onChange={(e) => updateCustomer("name", e.target.value)} placeholder="Enter your name" className="mt-2 w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40" />
              </label>
              <label className="block">
                <span className="text-sm text-stone-300">Phone / WhatsApp *</span>
                <input value={customer.phone} onChange={(e) => updateCustomer("phone", e.target.value)} placeholder="03XX XXXXXXX" className="mt-2 w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40" />
              </label>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm text-stone-300">City *</span>
                <input value={customer.city} onChange={(e) => updateCustomer("city", e.target.value)} placeholder="Lahore, Islamabad, Karachi..." className="mt-2 w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40" />
              </label>
              <label className="block">
                <span className="text-sm text-stone-300">Payment method</span>
                <select value={customer.paymentMethod} onChange={(e) => updateCustomer("paymentMethod", e.target.value)} className="mt-2 w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none focus:border-white/40">
                  <option>Cash on Delivery</option>
                  <option>Bank Transfer</option>
                  <option>JazzCash / EasyPaisa</option>
                </select>
              </label>
            </div>
            <label className="block">
              <span className="text-sm text-stone-300">Complete address *</span>
              <textarea value={customer.address} onChange={(e) => updateCustomer("address", e.target.value)} placeholder="House number, street, area, nearest landmark" rows={4} className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40" />
            </label>

            <label className="block">
              <span className="text-sm text-stone-300">Order notes</span>
              <textarea value={customer.notes} onChange={(e) => updateCustomer("notes", e.target.value)} placeholder="Any size note, delivery instruction, or preferred colour" rows={3} className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40" />
            </label>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <h4 className="text-xl font-semibold">Order summary</h4>

            <div className="mt-5 space-y-4">
              {cart.map((item) => (
                <div key={item.cartKey} className="flex gap-3 border-b border-white/10 pb-4 last:border-0">
                  <img src={item.image} alt={item.name} className="h-20 w-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="mt-1 text-xs text-stone-500">Size {item.size} · Qty {item.quantity}</p>
                    <p className="mt-2 text-sm text-stone-300">PKR {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
                ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm">
              <div className="flex justify-between text-stone-400">
                <span>Subtotal</span>
                <span>PKR {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "Free" : `PKR ${deliveryFee.toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between pt-2 text-lg font-semibold text-white">
                <span>Total</span>
                <span>PKR {grandTotal.toLocaleString()}</span>
              </div>
            </div>
            {!isCheckoutValid && (
              <p className="mt-5 rounded-2xl border border-red-400/20 bg-red-400/10 p-3 text-xs leading-5 text-red-200">
                Fill name, phone, city, address, and add at least one product before sending the order.
              </p>
            )}
            <a
              href={isCheckoutValid ? whatsappUrl : undefined}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => {
                if (!isCheckoutValid) event.preventDefault();
              }}
              className={`mt-5 block rounded-full px-5 py-3 text-center font-medium transition ${
                isCheckoutValid
                  ? "bg-white text-stone-950 hover:bg-stone-200"
                  : "cursor-not-allowed bg-white/20 text-stone-500"
              }`}
            >
                Send Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}