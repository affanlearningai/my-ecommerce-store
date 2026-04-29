"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";
import { calculateDeliveryFee } from "@/lib/order";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ProductCard from "@/components/ProductCard";
import ProductDetail from "@/components/ProductDetail";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import CollectionGrid from "@/components/CollectionGrid";
import AboutSection from "@/components/AboutSection";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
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

  const deliveryFee = calculateDeliveryFee(subtotal);
  const grandTotal = subtotal + deliveryFee;

  return (
    <main className="min-h-screen bg-stone-950 text-stone-100">
      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        cartCount={cartCount}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        grandTotal={grandTotal}
        onClose={() => setIsCartOpen(false)}
        onQuantityChange={updateQuantity}
        onRemove={removeFromCart}
        onCheckoutOpen={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        cart={cart}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        grandTotal={grandTotal}
        customer={customer}
        updateCustomer={updateCustomer}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <Header cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />
      <Hero />
      <TrustBar />

      <section id="new" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-stone-400">Just dropped</p>
            <h3 className="mt-3 text-3xl font-semibold md:text-4xl">New season essentials</h3>
          </div>
          <p className="max-w-xl text-sm leading-6 text-stone-400">
            The store now uses clean components instead of one ugly monster file.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenProduct={openProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      <ProductDetail
        product={selectedProduct}
        selectedSize={selectedSize}
        setSelectedSize={setSelectedSize}
        onAddToCart={addToCart}
        onCartOpen={() => setIsCartOpen(true)}
      />

      <CollectionGrid />
      <AboutSection />
      <Newsletter />
      <Footer />
    </main>
  );
}