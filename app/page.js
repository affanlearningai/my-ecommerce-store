export default function PremiumPakistanStorefront() {
  const products = [
    {
      id: 1,
      name: "Essential Oversized Tee",
      category: "Streetwear",
      price: 3490,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      tag: "Best Seller",
    },
    {
      id: 2,
      name: "Minimal Cargo Trousers",
      category: "Bottoms",
      price: 5890,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
      tag: "New In",
    },
    {
      id: 3,
      name: "Signature Zip Hoodie",
      category: "Outerwear",
      price: 6990,
      image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80",
      tag: "Limited",
    },
    {
      id: 4,
      name: "City Crossbody Bag",
      category: "Accessories",
      price: 4290,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      tag: "Trending",
    },
    {
      id: 5,
      name: "Classic Co-ord Set",
      category: "Women",
      price: 7490,
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      tag: "Premium",
    },
    {
      id: 6,
      name: "Relaxed Denim Jacket",
      category: "Men",
      price: 8290,
      image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80",
      tag: "Editor Pick",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-stone-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-stone-400">Pakistan</p>
            <h1 className="text-2xl font-semibold tracking-[0.2em]">NOIR DISTRICT</h1>
          </div>
          <nav className="hidden gap-8 text-sm text-stone-300 md:flex">
            <a href="#new" className="transition hover:text-white">New In</a>
            <a href="#shop" className="transition hover:text-white">Shop</a>
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <button className="rounded-full border border-white/15 px-4 py-2 text-stone-200 transition hover:bg-white hover:text-stone-950">Search</button>
            <button className="rounded-full bg-white px-4 py-2 font-medium text-stone-950 transition hover:bg-stone-200">Cart (0)</button>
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
              <a href="#about" className="rounded-full border border-white/15 px-6 py-3 text-white transition hover:bg-white hover:text-stone-950">View Brand Story</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-8 text-sm md:grid-cols-4 lg:px-8">
        {[
          "Cash on Delivery Available",
          "Nationwide Shipping",
          "Premium Packaging",
          "Easy Exchange Policy",
        ].map((item) => (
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
            This layout is flexible. You can turn it into a streetwear brand, accessories store, cosmetics site, or niche lifestyle shop without rewriting the whole frontend.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <div key={product.id} className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-96 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-medium text-stone-950">
                  {product.tag}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-stone-400">{product.category}</p>
                <div className="mt-3 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-xl font-medium">{product.name}</h4>
                    <p className="mt-2 text-sm text-stone-400">PKR {product.price.toLocaleString()}</p>
                  </div>
                  <button className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:bg-white hover:text-stone-950">
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="shop" className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Women",
              image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
            },
            {
              title: "Men",
              image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
            },
            {
              title: "Accessories",
              image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
            },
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
          <p className="leading-7">
            For Pakistan, a premium-looking custom store targeting young buyers is strongest when built around visual categories: fashion, accessories, beauty, gifting, or lifestyle. Commodity products without branding usually fail because they compete on price and look forgettable.
          </p>
          <p className="leading-7">
            This design intentionally leans premium: dark palette, large imagery, minimal copy, and restrained interface chrome. That makes cheap products look more expensive and gives you room to evolve the catalogue later.
          </p>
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
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full border border-white/10 bg-stone-900 px-5 py-3 text-white outline-none placeholder:text-stone-500"
              />
              <button className="rounded-full bg-white px-5 py-3 font-medium text-stone-950 transition hover:bg-stone-200">
                Join
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <p className="text-sm uppercase tracking-[0.35em] text-stone-400">Common questions</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            ["Do you deliver across Pakistan?", "Yes. Nationwide delivery and cash on delivery can be integrated."],
            ["Can this be changed to another product type?", "Yes. The frontend is modular and can be adapted to cosmetics, gadgets, jewellery, perfumes, or gifting."],
            ["Is this production-ready?", "This is a premium frontend starter. Payments, backend, database, and admin panel still need to be connected properly."],
            ["Can WhatsApp ordering be added?", "Yes. That is often smarter at early stage than forcing full checkout too soon."],
          ].map(([q, a]) => (
            <div key={q} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
              <h4 className="text-lg font-medium">{q}</h4>
              <p className="mt-3 text-sm leading-6 text-stone-400">{a}</p>
            </div>
          ))}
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
