export default function Header({ cartCount, onCartOpen }) {
  return (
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
          <button className="rounded-full border border-white/15 px-4 py-2 text-stone-200 transition hover:bg-white hover:text-stone-950">
            Search
          </button>
          <button
            onClick={onCartOpen}
            className="rounded-full bg-white px-4 py-2 font-medium text-stone-950 transition hover:bg-stone-200"
          >
            Cart ({cartCount})
          </button>
        </div>
      </div>
    </header>
  );
}