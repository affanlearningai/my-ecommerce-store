export default function Newsletter() {
  return (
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
            <button className="rounded-full bg-white px-5 py-3 font-medium text-stone-950 transition hover:bg-stone-200">
              Join
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}