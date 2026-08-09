"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const plants = [
  {
    name: "ჰორტენზია",
    note: "რბილი ფერი · ნახევრად ჩრდილი",
    image:
      "https://images.unsplash.com/photo-1599277100479-3252d492a19a?auto=format&fit=crop&w=900&q=90",
    className: "md:translate-y-8",
  },
  {
    name: "ლავანდა",
    note: "არომატი · მზიანი სივრცე",
    image:
      "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=900&q=90",
    className: "md:-translate-y-5",
  },
  {
    name: "ველური ვარდი",
    note: "ბუნებრივი ფორმა · მსუბუქი მოვლა",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=90",
    className: "md:translate-y-12",
  },
  {
    name: "დეკორატიული ბალახი",
    note: "ტექსტურა · ოთხივე სეზონი",
    image:
      "https://images.unsplash.com/photo-1531058240690-006c446962d8?auto=format&fit=crop&w=900&q=90",
    className: "md:translate-y-1",
  },
];

export default function SeasonalCollection() {
  return (
    <section id="collection" className="relative min-h-screen w-full shrink-0 overflow-hidden bg-[#efe8da] text-[#162316] md:h-screen md:w-screen">
      <SectionHeader theme="light" />

      <div className="animate-organic-float pointer-events-none absolute -left-28 bottom-[-9rem] h-80 w-80 rounded-[62%_38%_44%_56%/48%_62%_38%_52%] bg-[#d8edc8]/70" />
      {/* <div className="pointer-events-none absolute right-[8%] top-24 h-52 w-52 rounded-full border border-[#162316]/10" /> */}

      <div className="relative z-10 grid min-h-screen grid-cols-1 gap-10 px-6 pb-20 pt-28 sm:px-8 md:h-full md:min-h-0 md:grid-cols-[0.28fr_0.72fr] md:gap-8 md:px-20 md:pb-12 md:pt-28">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between py-3"
        >
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-[68%_32%_58%_42%] bg-[#6c7f5d]" />
              <p className="font-caps text-xs tracking-[0.3em] text-[#6c7f5d]">
                სეზონური არჩევანი
              </p>
            </div>

            <h2 className="font-caps max-w-sm text-5xl leading-[0.95] tracking-[-0.045em] md:text-6xl">
              ამ სეზონის
              <span className="block text-[#6c7f5d]">ცოცხალი ფერები</span>
            </h2>

            <p className="mt-7 max-w-xs text-[15px] leading-7 text-[#5d6a54]">
              მცენარეები, რომლებიც ახლა საუკეთესო ფორმაშია — თქვენი ბაღის,
              ტერასისა და ინტერიერისთვის.
            </p>
          </div>

          <div className="mt-8">
            <span className="text-xs font-bold tracking-[0.18em] text-[#6c7f5d]">
              გაზაფხული · ზაფხული
            </span>
            <div className="mt-4 flex items-center gap-2">
              {['#d8edc8', '#efc7bd', '#f1d98b', '#8e9f7f'].map((color) => (
                <span
                  key={color}
                  className="h-7 w-7 rounded-full border-4 border-[#efe8da] shadow-sm"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.12 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.055 } },
          }}
          className="grid min-h-0 grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-4"
        >
          {plants.map((plant, index) => (
            <motion.article
              key={plant.name}
              variants={{
                hidden: { opacity: 0, y: 34, scale: 0.94, rotate: -1.5 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  rotate: 0,
                  transition: {
                    duration: 0.58,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              className={`group relative min-h-[30rem] rounded-[8rem_8rem_2rem_2rem] bg-[#182719] shadow-[0_24px_60px_rgba(22,35,22,0.12)] md:min-h-0 ${plant.className}`}
            >
              <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#101a11]/90" />
              </div>

              <span className="absolute left-5 top-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#182719] text-xs font-black tracking-[0.08em] text-[#d8edc8] shadow-lg">
                {index + 1}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <h3 className="font-caps text-xl text-white md:text-2xl">
                  {plant.name}
                </h3>
                <p className="mt-2 text-xs leading-5 text-white/55">
                  {plant.note}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
