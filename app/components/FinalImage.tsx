"use client";

import { motion } from "framer-motion";

export default function FinalImage() {
  return (
    <section id="closing" className="relative h-[100svh] w-full shrink-0 overflow-hidden bg-[#182719] text-white md:h-screen md:w-screen">
      <motion.img
        initial={{ scale: 1.08, opacity: 0.65 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2200&q=95"
        alt="აყვავებული ბუნებრივი ბაღი"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/65" />
      <div className="absolute inset-0 bg-[#182719]/10" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-6 pb-10 sm:px-8 md:px-20 md:pb-14"
      >
        <div>
          <p className="text-sm font-black tracking-[0.4em]">FLORA</p>
          <h2 className="font-caps mt-4 max-w-3xl text-4xl leading-[0.98] tracking-[-0.04em] md:text-6xl">
            ბუნებასთან ახლოს
          </h2>
        </div>

        <div className="hidden items-center gap-4 text-xs text-white/65 md:flex">
          <span className="h-px w-16 bg-white/45" />
          <span>დასასრული</span>
        </div>
      </motion.div>
    </section>
  );
}
