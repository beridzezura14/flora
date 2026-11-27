"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import SeasonalCollection from "./components/SeasonalCollection";
import CareCalendar from "./components/CareCalendar";
import Contact from "./components/Contact";
import FinalImage from "./components/FinalImage";
import SectionHeader from "./components/SectionHeader";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  useLayoutEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (!targetId) return;

    document.getElementById(targetId)?.scrollIntoView({
      behavior: "auto",
      block: "start",
      inline: "start",
    });
  }, []);

  useEffect(() => {
    const restoreSection = () => {
      const targetId = window.location.hash.slice(1);
      if (!targetId) return;

      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "start",
      });
    };

    window.addEventListener("popstate", restoreSection);
    return () => window.removeEventListener("popstate", restoreSection);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const sectionsCount = 8;

    const handleWheel = (e: WheelEvent) => {
      if (!window.matchMedia("(min-width: 768px)").matches) return;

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
      className="h-[100svh] w-full overflow-x-hidden overflow-y-auto bg-[#f6efe4] md:h-screen md:w-screen md:overflow-hidden"
    >
      <SectionHeader theme="light" mobileOnly />

      <div className="flex min-h-screen w-full flex-col md:h-screen md:w-[800vw] md:flex-row">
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
