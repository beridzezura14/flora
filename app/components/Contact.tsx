"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  return (
    <section id="contact" className="relative min-h-screen w-full shrink-0 overflow-hidden bg-[#eef3df] text-[#162316] md:h-screen md:w-screen">
      <SectionHeader theme="light" />

      <div className="animate-organic-float pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-[58%_42%_63%_37%/46%_62%_38%_54%] bg-[#efc7bd]/45" />
      <div className="pointer-events-none absolute -bottom-48 right-[20%] h-[30rem] w-[30rem] rounded-full border border-[#162316]/10" />
      <div className="animate-soft-pulse pointer-events-none absolute -bottom-32 right-[24%] h-80 w-80 rounded-full border border-[#162316]/10" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 md:h-full md:min-h-0 md:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center px-6 pb-10 pt-28 sm:px-8 md:px-20 md:pb-12"
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-[68%_32%_58%_42%] bg-[#6c7f5d]" />
            <p className="font-caps text-xs tracking-[0.3em] text-[#6c7f5d]">
              დავიწყოთ საუბარი
            </p>
          </div>

          <h2 className="font-caps max-w-3xl text-5xl tracking-[-0.045em] sm:text-6xl">
            თქვენი სივრცე
            <span className="block text-[#6c7f5d]">შეიძლება გაცოცხლდეს.</span>
          </h2>

          <p className="mt-8 max-w-lg text-[15px] text-[#5d6a54]">
            მოგვიყევით სივრცის შესახებ — ერთად შევქმნით ბაღს, რომელიც თქვენს
            ყოველდღიურობას ბუნებრივ რიტმს შემატებს.
          </p>

          <div className="mt-12 flex flex-wrap gap-x-12 gap-y-5 text-sm">
            <a href="mailto:hello@flora.ge" className="group">
              <span className="block text-xs text-[#6c7f5d]">ელფოსტა</span>
              <span className="mt-1 block font-bold transition group-hover:text-[#6c7f5d]">
                hello@flora.ge
              </span>
            </a>
            <a href="tel:+995555123456" className="group">
              <span className="block text-xs text-[#6c7f5d]">ტელეფონი</span>
              <span className="mt-1 block font-bold transition group-hover:text-[#6c7f5d]">
                +995 555 12 34 56
              </span>
            </a>
            <div>
              <span className="block text-xs text-[#6c7f5d]">მისამართი</span>
              <span className="mt-1 block font-bold">თბილისი, საქართველო</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97, x: 30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-5 mb-10 overflow-hidden rounded-[2.5rem] bg-[#182719] p-7 text-white sm:mx-8 md:m-8 md:ml-0 md:mt-24 md:p-8 lg:p-10"
        >
          <div className="animate-organic-float-reverse pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-[42%_58%_64%_36%/58%_36%_64%_42%] bg-[#d8edc8]/10" />
          <div className="animate-soft-pulse pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#efc7bd]/10 blur-2xl" />

          <div className="relative flex h-full flex-col justify-between">
            <div>
              <span className="font-caps text-xs tracking-[0.25em] text-[#d8edc8]">
                უფასო კონსულტაცია
              </span>
              <h3 className="font-caps mt-5 max-w-md text-3xl leading-tight md:text-4xl">
                მოგვწერეთ თქვენი იდეის შესახებ
              </h3>
            </div>

            <form className="mt-6 space-y-4">
              <label className="block border-b border-white/20 pb-3 transition focus-within:border-[#d8edc8]">
                <span className="text-xs text-white/45">თქვენი სახელი</span>
                <input
                  type="text"
                  className="mt-2 w-full bg-transparent text-base outline-none placeholder:text-white/25"
                  placeholder="სახელი და გვარი"
                />
              </label>

              <label className="block border-b border-white/20 pb-3 transition focus-within:border-[#d8edc8]">
                <span className="text-xs text-white/45">საკონტაქტო ნომერი</span>
                <input
                  type="tel"
                  className="mt-2 w-full bg-transparent text-base outline-none placeholder:text-white/25"
                  placeholder="+995"
                />
              </label>

              <label className="block border-b border-white/20 pb-3 transition focus-within:border-[#d8edc8]">
                <span className="text-xs text-white/45">მოკლედ სივრცის შესახებ</span>
                <input
                  type="text"
                  className="mt-2 w-full bg-transparent text-base outline-none placeholder:text-white/25"
                  placeholder="ბაღი, ტერასა, ინტერიერი..."
                />
              </label>
            </form>

            <button
              type="button"
              className="group mt-6 flex w-full items-center justify-between rounded-full bg-[#d8edc8] px-7 py-4 font-bold text-[#182719] transition duration-500 hover:bg-white"
            >
              კონსულტაციის დაგეგმვა
              <span className="text-xl transition duration-500 group-hover:translate-x-1">
                →
              </span>
            </button>

            <footer className="mt-6 border-t border-white/10 pt-5">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-[1fr_auto_auto] sm:gap-7">
                <div>
                  <div className="text-sm font-black tracking-[0.3em] text-white">
                    FLORA
                  </div>
                  <p className="mt-2 max-w-[10rem] text-[10px] leading-4 text-white/35">
                    ბუნებასთან ახლოს, ყოველდღიურ სივრცეში.
                  </p>
                </div>

                <nav className="space-y-1.5 text-[11px] text-white/55">
                  <a href="#home" className="block transition hover:text-[#d8edc8]">
                    მთავარი
                  </a>
                  <a href="#services" className="block transition hover:text-[#d8edc8]">
                    სერვისები
                  </a>
                  <a href="#projects" className="block transition hover:text-[#d8edc8]">
                    პროექტები
                  </a>
                </nav>

                <div className="space-y-1.5 text-[11px] text-white/55">
                  <a href="#" className="block transition hover:text-[#d8edc8]">
                    ინსტაგრამი
                  </a>
                  <a href="#" className="block transition hover:text-[#d8edc8]">
                    ფეისბუკი
                  </a>
                  <a href="#" className="block transition hover:text-[#d8edc8]">
                    პინტერესტი
                  </a>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3 text-[10px] text-white/25">
                <span>© 2026 FLORA</span>
                <a href="#" className="transition hover:text-white/50">
                  კონფიდენციალურობა
                </a>
              </div>
            </footer>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
