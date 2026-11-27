"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

export default function Hero() {
  return (
    <section id="home" className="relative h-[100svh] w-full shrink-0 overflow-hidden bg-[#eef3df] text-[#162316] md:h-screen md:w-screen">
      <SectionHeader theme="light" />

      <div className="animate-soft-pulse absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#162316]/10" />
      <div className="animate-organic-float absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#162316]/10" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.11, delayChildren: 0.12 } },
        }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center"
      >
        <motion.p variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } }} className="mb-6 text-xs uppercase tracking-[0.45em] text-[#6c7f5d]">
          Botanical Garden Studio
        </motion.p>

        <motion.h1 variants={{ hidden: { opacity: 0, y: 38, scale: 0.97 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }} className="max-w-6xl text-5xl font-extrabold leading-[1] tracking-[-0.04em] sm:text-6xl md:text-[5rem]">
          Spaces Alive
          <br />
          With Nature
        </motion.h1>

        <motion.p variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }} className="mt-8 max-w-xl text-[15px] leading-8 text-[#5d6a54]">
          Flower gardens, botanical compositions and natural environments
          for homes and businesses.
        </motion.p>

        <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } } }} className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#contact" className="rounded-full bg-[#162316] px-8 py-4 text-sm font-semibold text-white transition hover:scale-105">
            Plan Your Garden
          </a>

          <a href="#projects" className="rounded-full border border-[#162316]/15 bg-white/40 px-8 py-4 text-sm font-semibold text-[#162316] backdrop-blur transition hover:scale-105">
            Gallery
          </a>
        </motion.div>
      </motion.div>

      <FloatingCard className="left-10 top-32 rotate-[-8deg]" title="Roses" />
      <FloatingCard className="right-16 top-36 rotate-[7deg]" title="Lavender" />
      <FloatingCard className="bottom-20 left-24 rotate-[6deg]" title="Garden Care" />
      <FloatingCard className="bottom-24 right-28 rotate-[-6deg]" title="Seasonal" />

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.35em] text-[#162316]/45">
        scroll →
      </div>
    </section>
  );
}

function FloatingCard({
  title,
  className,
}: {
  title: string;
  className: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.35 }}
      className={`absolute hidden rounded-[2rem] border border-[#162316]/10 bg-white/45 px-6 py-5 shadow-xl shadow-black/5 backdrop-blur-xl md:block ${className}`}
    >
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7b8c6e]">
        FLORA
      </p>
      <h3 className="mt-2 text-2xl tracking-[-0.02em]">
        {title}
      </h3>
    </motion.div>
  );
}
