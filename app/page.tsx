"use client";

import { useEffect, useRef } from "react";

import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import SeasonalCollection from "./components/SeasonalCollection";
import CareCalendar from "./components/CareCalendar";
import Contact from "./components/Contact";
import FinalImage from "./components/FinalImage";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const sectionsCount = 8;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      if (isScrolling.current) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const currentIndex = Math.round(el.scrollLeft / window.innerWidth);
      const nextIndex = Math.max(
        0,
        Math.min(currentIndex + direction, sectionsCount - 1)
      );

      if (nextIndex === currentIndex) return;

      isScrolling.current = true;

      el.scrollTo({
        left: nextIndex * window.innerWidth,
        behavior: "smooth",
      });

      setTimeout(() => {
        isScrolling.current = false;
      }, 700);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      el.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <main
      ref={scrollRef}
      className="h-screen w-screen overflow-hidden bg-[#f6efe4]"
    >


      <div className="flex h-screen w-[800vw]">
        <Hero />
        <About />
        <Services />
        <Projects />
        <SeasonalCollection />
        <CareCalendar />
        <Contact />
        <FinalImage />
      </div>
    </main>
  );
}
