"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const projects = [
  {
    number: "01",
    title: "ქალაქის ეზო",
    category: "კერძო ბაღი · თბილისი",
    image:
      "https://images.unsplash.com/photo-1558521958-0a228e77e984?auto=format&fit=crop&w=1400&q=90",
    className: "md:col-span-7 md:row-span-2",
  },
  {
    number: "02",
    title: "მწვანე ტერასა",
    category: "ტერასა · ბათუმი",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=90",
    className: "md:col-span-5",
  },
  {
    number: "03",
    title: "ველური რიტმი",
    category: "ლანდშაფტი · კახეთი",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=90",
    className: "md:col-span-5",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative min-h-screen w-full shrink-0 overflow-hidden bg-[#182719] text-white md:h-screen md:w-screen">
      <SectionHeader theme="dark" />

      <div className="animate-organic-float pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-[63%_37%_55%_45%/42%_62%_38%_58%] bg-[#d8edc8]/[0.06]" />
      <div className="animate-soft-pulse pointer-events-none absolute -right-16 top-24 h-64 w-64 rounded-full border border-white/10" />

      <div className="relative z-10 grid min-h-screen grid-cols-1 gap-10 px-6 pb-14 pt-28 md:h-full md:min-h-0 md:grid-cols-[0.32fr_0.68fr] md:gap-8 md:px-20 md:pb-10 md:pt-28">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between py-2"
        >
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-[65%_35%_58%_42%] bg-[#d8edc8]" />
              <p className="font-caps text-xs tracking-[0.3em] text-[#d8edc8]">
                რჩეული პროექტები
              </p>
            </div>

            <h2 className="font-caps max-w-md text-[39px] leading-[1.2] tracking-[-0.04em]">
              ბუნებასთან ერთად
              <span className="block text-[#d8edc8]">სივრცეები შექმნილი</span>
              
            </h2>

            <p className="mt-4 max-w-sm text-[15px] leading-7 text-white/55">
              თითოეული ბაღი განსხვავებულ ისტორიას ჰყვება — სივრცის, სინათლისა
              და მცენარეების ბუნებრივი დიალოგით.
            </p>
          </div>

          <a href="#projects" className="group mt-8 flex w-fit items-center gap-4 text-sm font-bold">
            ყველა პროექტი
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d8edc8] text-lg text-[#182719] transition duration-500 group-hover:translate-x-1 group-hover:rotate-45">
              →
            </span>
          </a>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid min-h-0 grid-cols-1 gap-4 md:grid-cols-12 md:grid-rows-2"
        >
          {projects.map((project) => (
            <motion.article
              key={project.number}
              variants={{
                hidden: { opacity: 0, scale: 0.94, y: 28, rotate: -1.5 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  rotate: 0,
                  transition: {
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              className={`group relative min-h-[22rem] overflow-hidden rounded-[1.75rem] md:min-h-0 ${project.className}`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/75" />

              <span className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-2 text-[10px] font-black tracking-[0.14em] text-[#182719] backdrop-blur md:left-6 md:top-6">
                {project.number}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                  {project.category}
                </p>
                <h3 className="font-caps text-2xl text-white md:text-3xl">
                  {project.title}
                </h3>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
