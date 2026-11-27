"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useState } from "react";

const navigation = [
  { label: "Home", target: "home" },
  { label: "About", target: "about" },
  { label: "Services", target: "services" },
  { label: "Projects", target: "projects" },
  { label: "Collection", target: "collection" },
  { label: "Care", target: "care" },
  { label: "Contact", target: "contact" },
];

export default function SectionHeader({
  theme,
  mobileOnly = false,
}: {
  theme: "light" | "dark";
  mobileOnly?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const mobileNavId = useId();
  const color = theme === "dark" ? "text-white" : "text-[#1f2b20]";
  const navColor = theme === "dark" ? "text-white/70" : "text-[#1f2b20]/70";
  const menuSurface =
    theme === "dark"
      ? "border-white/10 bg-[#182719]/95 text-white"
      : "border-[#162316]/10 bg-[#f6efe4]/95 text-[#162316]";

  const navigateTo = (target: string) => {
    window.history.pushState(null, "", `#${target}`);
    document.getElementById(target)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
      inline: "start",
    });
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!mobileOnly) return;

    const scrollContainer = document.querySelector("main");
    if (!scrollContainer) return;

    const updateHeader = () => setHasScrolled(scrollContainer.scrollTop > 24);
    updateHeader();
    scrollContainer.addEventListener("scroll", updateHeader, { passive: true });

    return () => scrollContainer.removeEventListener("scroll", updateHeader);
  }, [mobileOnly]);

  useEffect(() => {
    const sections = navigation
      .map(({ target }) => document.getElementById(target))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const target = visible.target.id;
          setActiveSection(target);

          if (window.location.hash !== `#${target}`) {
            window.history.replaceState(null, "", `#${target}`);
          }
        }
      },
      {
        root: document.querySelector("main"),
        threshold: [0.35, 0.55, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`left-0 top-0 z-50 w-full items-center justify-between px-8 md:px-20 ${
        mobileOnly
          ? `fixed z-[100] flex py-5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 md:hidden ${
              hasScrolled
                ? "border-b border-[#162316]/10 bg-[#f6efe4]/80 shadow-[0_8px_30px_rgba(22,35,22,0.08)] backdrop-blur-xl"
                : "border-b border-transparent bg-transparent shadow-none backdrop-blur-none"
            }`
          : "absolute hidden py-8 md:flex"
      }`}
    >
      <a
        href="#home"
        onClick={(event) => {
          event.preventDefault();
          navigateTo("home");
        }}
        className={`text-lg font-bold tracking-[0.35em] ${color}`}
        aria-label="Return to the home section"
      >
        FLORA
      </a>

      <nav className={`hidden items-center gap-5 text-sm font-semibold lg:gap-7 md:flex ${navColor}`}>
        {navigation.map((item) => (
          <a
            key={item.target}
            href={`#${item.target}`}
            onClick={(event) => {
              event.preventDefault();
              navigateTo(item.target);
            }}
            aria-current={activeSection === item.target ? "page" : undefined}
            className={`relative whitespace-nowrap transition after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-current after:transition-all after:duration-300 hover:after:w-full ${
              activeSection === item.target
                ? "text-current after:w-full"
                : "after:w-0"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        className={`relative z-50 flex h-11 w-11 items-center justify-center rounded-full border md:hidden ${
          theme === "dark"
            ? "border-white/20 bg-white/10"
            : "border-[#162316]/15 bg-white/45"
        } ${color}`}
        aria-expanded={menuOpen}
        aria-controls={mobileNavId}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
      >
        <span className="sr-only">Menu</span>
        <span className="relative h-4 w-5">
          <span
            className={`absolute left-0 top-0 h-px w-5 bg-current transition duration-300 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`absolute left-0 top-[7px] h-px w-5 bg-current transition duration-300 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-0 top-[14px] h-px w-5 bg-current transition duration-300 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id={mobileNavId}
            initial={{ y: -18 }}
            animate={{ y: 0 }}
            exit={{ y: -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute left-5 right-5 top-[5.5rem] overflow-hidden rounded-[1.75rem] border p-3 shadow-2xl backdrop-blur-xl md:hidden ${menuSurface}`}
          >
            {navigation.map((item, index) => (
              <a
                key={item.target}
                href={`#${item.target}`}
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo(item.target);
                }}
                aria-current={activeSection === item.target ? "page" : undefined}
                className={`flex items-center justify-between rounded-2xl px-5 py-3 text-xl font-semibold transition hover:bg-current/5 ${
                  activeSection === item.target ? "bg-current/5 underline underline-offset-8" : ""
                }`}
              >
                {item.label}
                <span className="text-sm opacity-45">0{index + 1}</span>
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
