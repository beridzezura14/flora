export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-transparent px-8 py-8 md:px-20">
      <div className="flex items-center justify-between">
        <div className="text-lg font-bold tracking-[0.35em] text-[#1f2b20]">
          FLORA
        </div>

        <nav className="hidden items-center gap-10 text-sm font-semibold text-[#1f2b20]/70 md:flex">
          <a href="#" className="transition hover:text-[#1f2b20]">
            Home
          </a>
          <a href="#" className="transition hover:text-[#1f2b20]">
            About
          </a>
          <a href="#" className="transition hover:text-[#1f2b20]">
            Gallery
          </a>
          <a href="#" className="transition hover:text-[#1f2b20]">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
