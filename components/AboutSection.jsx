export default function AboutSection() {
  return (
    <section id="about" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-8">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-stone-400">Why this concept works</p>
        <h3 className="mt-4 text-4xl font-semibold leading-tight">
          You do not need the perfect product first. You need a store structure that can carry multiple product angles.
        </h3>
      </div>
      <div className="space-y-6 text-stone-300">
        <p className="leading-7">
          For Pakistan, a premium-looking custom store targeting young buyers is strongest when built around visual categories: fashion, accessories, beauty, gifting, or lifestyle.
        </p>
        <p className="leading-7">
          This design intentionally leans premium: dark palette, large imagery, minimal copy, restrained interface chrome, product detail flow, a cart drawer, and WhatsApp checkout.
        </p>
      </div>
    </section>
  );
}