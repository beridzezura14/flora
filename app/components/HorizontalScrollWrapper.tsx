"use client";

import { useEffect, useRef } from "react";

export default function HorizontalScrollWrapper({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      // 1. ვამოწმებთ, მაუსის სქროლია თუ არა
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        // 2. ჰორიზონტალურ სქროლს ვუმატებთ ვერტიკალურს
        el.scrollLeft += e.deltaY;
      }
    };

    // ვუსმენთ უშუალოდ ჩვენს კონტეინერზე
    el.addEventListener("wheel", handleWheel, { passive: false });

    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div 
      ref={containerRef}
      // აქ დავამატე 'touch-pan-x' რაც ეხმარება ბრაუზერს გაიგოს სქროლის მიმართულება
      className="flex h-screen w-screen overflow-x-auto overflow-y-hidden snap-x snap-mandatory touch-pan-x"
      style={{ scrollbarWidth: 'none' }}
    >
      {children}
    </div>
  );
}