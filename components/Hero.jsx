export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/70 to-transparent" />
      <img
        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1600&q=80"
        alt="Premium fashion storefront"
        className="h-[88vh] w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 mx-auto flex max-w-7xl items-center px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-stone-300">
            Premium youth fashion for Pakistan
          </p>
          <h2 className="text-5xl font-semibold leading-tight md:text-7xl">
            Built for taste, not noise.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-stone-300 md:text-lg">
            A custom luxury-inspired storefront for fashion, accessories, or lifestyle products aimed at young buyers who care about presentation as much as product.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#shop" className="rounded-full bg-white px-6 py-3 font-medium text-stone-950 transition hover:bg-stone-200">
              Shop Collection
            </a>
            <a href="#product" className="rounded-full border border-white/15 px-6 py-3 text-white transition hover:bg-white hover:text-stone-950">
              View Product
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}