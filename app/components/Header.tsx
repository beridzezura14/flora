export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-transparent px-8 py-8 md:px-20">
      <div className="flex items-center justify-between">
        <div className="text-lg font-black tracking-[0.35em] text-[#1f2b20]">
          FLORA
        </div>

        <nav className="hidden items-center gap-10 text-sm font-bold text-[#1f2b20]/70 md:flex">
          <a href="#" className="transition hover:text-[#1f2b20]">
            მთავარი
          </a>
          <a href="#" className="transition hover:text-[#1f2b20]">
            ჩვენ შესახებ
          </a>
          <a href="#" className="transition hover:text-[#1f2b20]">
            გალერეა
          </a>
          <a href="#" className="transition hover:text-[#1f2b20]">
            კონტაქტი
          </a>
        </nav>
      </div>
    </header>
  );
}
