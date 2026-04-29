export default function Footer() {
  return (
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
  );
}