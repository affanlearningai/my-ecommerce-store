export default function ProductCard({ product, onOpenProduct, onAddToCart }) {
  return (
    <div className="group relative flex flex-col">
      <div 
        onClick={() => onOpenProduct(product)}
        className="relative aspect-[4/5] w-full overflow-hidden bg-stone-900 cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      
      <div className="mt-6 flex flex-col gap-1">
        <h4 onClick={() => onOpenProduct(product)} className="text-lg font-medium cursor-pointer hover:text-stone-400 transition-colors">
          {product.name}
        </h4>
        
        {/* THE FIX: Added a check (product.price || 0) to prevent the .toLocaleString() error */}
        <p className="text-sm text-stone-500">
          PKR {(product.price || 0).toLocaleString()}
        </p>
        
        <button
          onClick={() => onAddToCart(product)}
          className="mt-4 border border-stone-800 py-2 text-sm uppercase tracking-widest hover:bg-stone-100 hover:text-stone-950 transition-all"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}