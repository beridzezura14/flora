export default function SectionHeader({ theme }: { theme: "light" | "dark" }) {
  const color = theme === "dark" ? "text-white" : "text-[#1f2b20]";
  const navColor = theme === "dark" ? "text-white/70" : "text-[#1f2b20]/70";

  return (
    <header className="absolute left-0 top-0 z-50 flex w-full items-center justify-between px-8 py-8 md:px-20">
      <div className={`text-lg font-black tracking-[0.35em] ${color}`}>
        FLORA
      </div>

      <nav className={`hidden items-center gap-10 text-sm font-bold md:flex ${navColor}`}>
        {["მთავარი", "ჩვენ შესახებ", "გალერეა", "კონტაქტი"].map((item) => (
          <a
            key={item}
            href="#"
            className="relative transition after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
          >
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}
