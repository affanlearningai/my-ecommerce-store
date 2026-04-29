export default function ProductDetail({ product, selectedSize, setSelectedSize, onAddToCart, onCartOpen }) {
  return (
    <section id="product" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/5 p-6 md:p-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[1.5rem]">
          <img src={product.image} alt={product.name} className="h-full min-h-[32rem] w-full object-cover" />
        </div>

        <div className="flex flex-col justify-center py-4">
          <p className="text-sm uppercase tracking-[0.35em] text-stone-400">{product.category}</p>
          <h3 className="mt-4 text-4xl font-semibold md:text-5xl">{product.name}</h3>
          <p className="mt-4 text-2xl text-stone-200">PKR {product.price.toLocaleString()}</p>
          <p className="mt-6 max-w-xl leading-7 text-stone-400">{product.description}</p>

          <div className="mt-8">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-stone-500">Select size</p>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((size) => (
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
              onClick={() => onAddToCart(product, selectedSize)}
              className="rounded-full bg-white px-6 py-3 font-medium text-stone-950 transition hover:bg-stone-200"
            >
              Add to Cart
            </button>
            <button
              onClick={onCartOpen}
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
  );
}