"use client";

import { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "923127671112"; // Replace with your business WhatsApp number, e.g. 923075506868

export default function PremiumPakistanStorefront() {
  const products = [
    {
      id: 1,
      name: "Essential Oversized Tee",
      category: "Streetwear",
      price: 3490,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      tag: "Best Seller",
      description:
        "A heavyweight oversized tee built for daily wear. Clean silhouette, premium cotton feel, and a relaxed fit for streetwear styling.",
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: 2,
      name: "Minimal Cargo Trousers",
      category: "Bottoms",
      price: 5890,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
      tag: "New In",
      description:
        "Structured cargo trousers with a clean cut. Designed for a premium casual look without looking overdone.",
      sizes: ["28", "30", "32", "34", "36"],
    },
    {
      id: 3,
      name: "Signature Zip Hoodie",
      category: "Outerwear",
      price: 6990,
      image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80",
      tag: "Limited",
      description:
        "A soft zip hoodie with a structured premium finish. Easy to layer and built for winter drops.",
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: 4,
      name: "City Crossbody Bag",
      category: "Accessories",
      price: 4290,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      tag: "Trending",
      description:
        "A compact crossbody bag for everyday city use. Premium look, practical storage, and strong styling value.",
      sizes: ["One Size"],
    },
    {
      id: 5,
      name: "Classic Co-ord Set",
      category: "Women",
      price: 7490,
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      tag: "Premium",
      description:
        "A polished co-ord set made for easy styling. Strong for Instagram-led product positioning and premium packaging.",
      sizes: ["XS", "S", "M", "L"],
    },
    {
      id: 6,
      name: "Relaxed Denim Jacket",
      category: "Men",
      price: 8290,
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
      tag: "Editor Pick",
      description:
        "A relaxed denim jacket with premium street styling. Built as a hero piece for seasonal collections.",
      sizes: ["S", "M", "L", "XL"],
    },
  ];

  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [selectedSize, setSelectedSize] = useState(products[0].sizes[0]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
    paymentMethod: "Cash on Delivery",
    notes: "",
  });

  function openProduct(product) {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    window.location.hash = "product";
  }

  function addToCart(product, size = product.sizes[0]) {
    const cartKey = `${product.id}-${size}`;
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.cartKey === cartKey);

      if (existingItem) {
        return currentCart.map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentCart, { ...product, size, quantity: 1, cartKey }];
    });
    setIsCartOpen(true);
  }

  function updateQuantity(cartKey, change) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: Math.max(0, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(cartKey) {
    setCart((currentCart) => currentCart.filter((item) => item.cartKey !== cartKey));
  }

  function updateCustomer(field, value) {
    setCustomer((currentCustomer) => ({ ...currentCustomer, [field]: value }));
  }

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  const deliveryFee = subtotal >= 7000 || subtotal === 0 ? 0 : 250;
  const grandTotal = subtotal + deliveryFee;

  const isCheckoutValid =
    cart.length > 0 &&
    customer.name.trim() &&
    customer.phone.trim() &&
    customer.city.trim() &&
    customer.address.trim();

  const whatsappMessage = useMemo(() => {
    const orderLines = cart
      .map(
        (item, index) =>
          `${index + 1}. ${item.name}%0A   Size: ${item.size}%0A   Qty: ${item.quantity}%0A   Price: PKR ${(
            item.price * item.quantity
          ).toLocaleString()}`
      )
      .join("%0A%0A");

    return `Hello, I want to place an order.%0A%0AOrder Details:%0A${orderLines}%0A%0ASubtotal: PKR ${subtotal.toLocaleString()}%0ADelivery: ${
      deliveryFee === 0 ? "Free" : `PKR ${deliveryFee.toLocaleString()}`
    }%0ATotal: PKR ${grandTotal.toLocaleString()}%0A%0ACustomer Details:%0AName: ${encodeURIComponent(
      customer.name
    )}%0APhone: ${encodeURIComponent(customer.phone)}%0ACity: ${encodeURIComponent(
      customer.city
    )}%0AAddress: ${encodeURIComponent(customer.address)}%0APayment: ${encodeURIComponent(
      customer.paymentMethod
    )}%0ANotes: ${encodeURIComponent(customer.notes || "None")}`;
  }, [cart, subtotal, deliveryFee, grandTotal, customer]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          <button
            aria-label="Close cart overlay"
            className="absolute inset-0 cursor-default"
            onClick={() => setIsCartOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-stone-950 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-stone-400">Your cart</p>
                <h3 className="mt-1 text-2xl font-semibold">{cartCount} item{cartCount === 1 ? "" : "s"}</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white hover:text-stone-950"
              >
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
                          <button
                            onClick={() => removeFromCart(item.cartKey)}
                            className="h-fit text-xs text-stone-500 hover:text-white"
                          >
                            Remove
                          </button>
                        </div>
                        <div className="mt-auto flex items-center gap-3 pt-4">
                          <button
                            onClick={() => updateQuantity(item.cartKey, -1)}
                            className="grid h-8 w-8 place-items-center rounded-full border border-white/10 hover:bg-white hover:text-stone-950"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.cartKey, 1)}
                            className="grid h-8 w-8 place-items-center rounded-full border border-white/10 hover:bg-white hover:text-stone-950"
                          >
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
                  <p className="mt-2 text-xs leading-5 text-stone-500">Free delivery above PKR 7,000. Adjust this rule later if your margins cannot handle it.</p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="mt-5 w-full rounded-full bg-white px-5 py-3 font-medium text-stone-950 transition hover:bg-stone-200"
                  >
                    Checkout on WhatsApp
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 px-4 py-8 backdrop-blur-sm">
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-stone-950 p-6 shadow-2xl md:p-8">
            <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-stone-400">Checkout</p>
                <h3 className="mt-2 text-3xl font-semibold">Confirm order details</h3>
                <p className="mt-2 text-sm text-stone-400">This sends the full order to WhatsApp. No payment gateway needed yet.</p>
              </div>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="w-fit rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white hover:text-stone-950"
              >
                Close
              </button>
            </div>

            <div className="grid gap-8 py-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="text-sm text-stone-300">Full name *</span>
                    <input
                      value={customer.name}
                      onChange={(event) => updateCustomer("name", event.target.value)}
                      placeholder="Enter your name"
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm text-stone-300">Phone / WhatsApp *</span>
                    <input
                      value={customer.phone}
                      onChange={(event) => updateCustomer("phone", event.target.value)}
                      placeholder="03XX XXXXXXX"
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40"
                    />
                  </label>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block">
                    <span className="text-sm text-stone-300">City *</span>
                    <input
                      value={customer.city}
                      onChange={(event) => updateCustomer("city", event.target.value)}
                      placeholder="Lahore, Islamabad, Karachi..."
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm text-stone-300">Payment method</span>
                    <select
                      value={customer.paymentMethod}
                      onChange={(event) => updateCustomer("paymentMethod", event.target.value)}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none focus:border-white/40"
                    >
                      <option>Cash on Delivery</option>
                      <option>Bank Transfer</option>
                      <option>JazzCash / EasyPaisa</option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="text-sm text-stone-300">Complete address *</span>
                  <textarea
                    value={customer.address}
                    onChange={(event) => updateCustomer("address", event.target.value)}
                    placeholder="House number, street, area, nearest landmark"
                    rows={4}
                    className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40"
                  />
                </label>

                <label className="block">
                  <span className="text-sm text-stone-300">Order notes</span>
                  <textarea
                    value={customer.notes}
                    onChange={(event) => updateCustomer("notes", event.target.value)}
                    placeholder="Any size note, delivery instruction, or preferred colour"
                    rows={3}
                    className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-stone-900 px-4 py-3 text-white outline-none placeholder:text-stone-600 focus:border-white/40"
                  />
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
                <p className="mt-3 text-xs leading-5 text-stone-500">
                  Replace WHATSAPP_NUMBER at the top of the file with your own business number. Use country code without +.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-white/10 bg-stone-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-stone-400">Pakistan</p>
            <h1 className="text-2xl font-semibold tracking-[0.2em]">NOIR DISTRICT</h1>
          </div>
          <nav className="hidden gap-8 text-sm text-stone-300 md:flex">
            <a href="#new" className="transition hover:text-white">New In</a>
            <a href="#product" className="transition hover:text-white">Product</a>
            <a href="#shop" className="transition hover:text-white">Shop</a>
            <a href="#about" className="transition hover:text-white">About</a>
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <button className="rounded-full border border-white/15 px-4 py-2 text-stone-200 transition hover:bg-white hover:text-stone-950">Search</button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="rounded-full bg-white px-4 py-2 font-medium text-stone-950 transition hover:bg-stone-200"
            >
              Cart ({cartCount})
            </button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/70 to-transparent" />
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1600&q=80"
          alt="Premium fashion storefront"
          className="h-[88vh] w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 mx-auto flex max-w-7xl items-center px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-stone-300">Premium youth fashion for Pakistan</p>
            <h2 className="text-5xl font-semibold leading-tight md:text-7xl">Built for taste, not noise.</h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-stone-300 md:text-lg">
              A custom luxury-inspired storefront for fashion, accessories, or lifestyle products aimed at young buyers who care about presentation as much as product.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#shop" className="rounded-full bg-white px-6 py-3 font-medium text-stone-950 transition hover:bg-stone-200">Shop Collection</a>
              <a href="#product" className="rounded-full border border-white/15 px-6 py-3 text-white transition hover:bg-white hover:text-stone-950">View Product</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-8 text-sm md:grid-cols-4 lg:px-8">
        {["Cash on Delivery Available", "Nationwide Shipping", "Premium Packaging", "Easy Exchange Policy"].map((item) => (
          <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-stone-300">
            {item}
          </div>
        ))}
      </section>

      <section id="new" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-stone-400">Just dropped</p>
            <h3 className="mt-3 text-3xl font-semibold md:text-4xl">New season essentials</h3>
          </div>
          <p className="max-w-xl text-sm leading-6 text-stone-400">
            The store now supports a cart, customer details, delivery calculation, and WhatsApp checkout.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <div key={product.id} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
              <button onClick={() => openProduct(product)} className="relative block w-full overflow-hidden text-left">
                <img src={product.image} alt={product.name} className="h-96 w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-medium text-stone-950">{product.tag}</span>
              </button>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-stone-400">{product.category}</p>
                <div className="mt-3 flex items-start justify-between gap-4">
                  <button onClick={() => openProduct(product)} className="text-left">
                    <h4 className="text-xl font-medium hover:text-stone-300">{product.name}</h4>
                    <p className="mt-2 text-sm text-stone-400">PKR {product.price.toLocaleString()}</p>
                  </button>
                  <button
                    onClick={() => addToCart(product)}
                    className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white hover:text-stone-950"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="product" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[1.5rem]">
            <img src={selectedProduct.image} alt={selectedProduct.name} className="h-full min-h-[32rem] w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center py-4">
            <p className="text-sm uppercase tracking-[0.35em] text-stone-400">{selectedProduct.category}</p>
            <h3 className="mt-4 text-4xl font-semibold md:text-5xl">{selectedProduct.name}</h3>
            <p className="mt-4 text-2xl text-stone-200">PKR {selectedProduct.price.toLocaleString()}</p>
            <p className="mt-6 max-w-xl leading-7 text-stone-400">{selectedProduct.description}</p>

            <div className="mt-8">
              <p className="mb-3 text-sm uppercase tracking-[0.25em] text-stone-500">Select size</p>
              <div className="flex flex-wrap gap-3">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-full border px-5 py-2 text-sm transition ${
                      selectedSize === size
                        ? "border-white bg-white text-stone-950"
                        : "border-white/15 text-stone-300 hover:bg-white hover:text-stone-950"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => addToCart(selectedProduct, selectedSize)}
                className="rounded-full bg-white px-6 py-3 font-medium text-stone-950 transition hover:bg-stone-200"
              >
                Add to Cart
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className="rounded-full border border-white/15 px-6 py-3 text-white transition hover:bg-white hover:text-stone-950"
              >
                View Cart
              </button>
            </div>

            <div className="mt-8 grid gap-3 text-sm text-stone-400 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 p-4">COD supported</div>
              <div className="rounded-2xl border border-white/10 p-4">Exchange within 7 days</div>
              <div className="rounded-2xl border border-white/10 p-4">Premium packaging</div>
            </div>
          </div>
        </div>
      </section>

      <section id="shop" className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { title: "Women", image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80" },
            { title: "Men", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80" },
            { title: "Accessories", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80" },
          ].map((collection) => (
            <div key={collection.title} className="relative overflow-hidden rounded-[2rem] border border-white/10">
              <img src={collection.image} alt={collection.title} className="h-[30rem] w-full object-cover opacity-75" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent p-8">
                <div>
                  <h4 className="text-3xl font-semibold">{collection.title}</h4>
                  <button className="mt-4 rounded-full bg-white px-5 py-3 text-sm font-medium text-stone-950 transition hover:bg-stone-200">
                    Explore Collection
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-stone-400">Why this concept works</p>
          <h3 className="mt-4 text-4xl font-semibold leading-tight">You do not need the perfect product first. You need a store structure that can carry multiple product angles.</h3>
        </div>
        <div className="space-y-6 text-stone-300">
          <p className="leading-7">For Pakistan, a premium-looking custom store targeting young buyers is strongest when built around visual categories: fashion, accessories, beauty, gifting, or lifestyle.</p>
          <p className="leading-7">This design intentionally leans premium: dark palette, large imagery, minimal copy, restrained interface chrome, product detail flow, a cart drawer, and WhatsApp checkout.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 md:p-12">
          <p className="text-sm uppercase tracking-[0.35em] text-stone-400">Newsletter</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="text-3xl font-semibold">Launch updates, private drops, early access.</h3>
              <p className="mt-3 max-w-2xl text-stone-400">Use this for lead capture even before you finalise inventory.</p>
            </div>
            <div className="flex w-full max-w-md gap-3">
              <input type="email" placeholder="Enter your email" className="w-full rounded-full border border-white/10 bg-stone-900 px-5 py-3 text-white outline-none placeholder:text-stone-500" />
              <button className="rounded-full bg-white px-5 py-3 font-medium text-stone-950 transition hover:bg-stone-200">Join</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold tracking-[0.2em]">NOIR DISTRICT</p>
            <p className="mt-2 text-sm text-stone-400">Premium custom storefront starter for the Pakistan market.</p>
          </div>
          <div className="flex gap-6 text-sm text-stone-400">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">TikTok</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
