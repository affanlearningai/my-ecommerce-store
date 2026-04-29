export default function TrustBar() {
  const items = [
    "Cash on Delivery Available",
    "Nationwide Shipping",
    "Premium Packaging",
    "Easy Exchange Policy",
  ];

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-8 text-sm md:grid-cols-4 lg:px-8">
      {items.map((item) => (
        <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-stone-300">
          {item}
        </div>
      ))}
    </section>
  );
}