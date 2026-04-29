export default function CollectionGrid() {
  const collections = [
    {
      title: "Women",
      image:
        "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Men",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Accessories",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-3">
        {collections.map((collection) => (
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
  );
}