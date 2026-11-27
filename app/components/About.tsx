"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 45, scale: 0.96, rotate: -1.2 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const cards = [
  {
    number: "01",
    title: "Plan",
    text: "Understanding the space and planning it with precision",
    image:
      "https://images.unsplash.com/photo-1558521958-0a228e77e984?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    title: "Plant",
    text: "Selecting plants that naturally suit their environment",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    title: "Care",
    text: "Thoughtful care, consultation and sustainable growth",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function About() {
  return (
    <section id="about" className="relative min-h-screen w-full shrink-0 overflow-hidden bg-[#F6EFE4] text-[#182719] md:h-screen md:w-screen">
      {/* ჰედერს არ ვცვლით */}
      <SectionHeader theme="light" />

      {/* მსუბუქი ფონური ფორმები */}
      <div className="animate-organic-float pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-[#EEF3DF]/60 blur-3xl" />
      <div className="animate-organic-float-reverse pointer-events-none absolute -right-36 bottom-0 h-96 w-96 rounded-full bg-[#EFC7BD]/20 blur-3xl" />

      <div className="relative z-10 flex min-h-screen items-center px-5 pb-10 pt-24 sm:px-8 md:h-full md:px-10 md:pb-8 md:pt-24 lg:px-14 xl:px-20">
        <div className="mx-auto grid w-full max-w-[1800px] grid-cols-1 gap-10 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#182719]/60">
              About Flora
            </p>

            <h2 className="mt-6 text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl md:leading-[0.9] md:tracking-[-0.055em]">
              About
              <span className="block">Flora</span>
            </h2>

            <p className="mt-8 max-w-[290px] text-[15px] leading-7 text-[#162316]/65">
              Flora creates thoughtful gardens and botanical spaces that bring
              natural rhythm, calm and individual character to every setting.
            </p>

            <div className="mt-8 h-px w-20 bg-[#182719]/35" />

            <div className="mt-10 max-w-[250px]">
              <LeafIcon />

              <p className="mt-5 text-sm font-semibold leading-6 text-[#182719]/80">
                Decoration that becomes atmosphere.
              </p>
            </div>
          </motion.div>

          {/* CARDS */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-5 lg:h-[69vh] lg:overflow-visible lg:pb-0"
          >
            {cards.map((card, index) => (
              <motion.article
                key={card.title}
                variants={cardVariants}
                className={`group relative min-h-[560px] min-w-[82vw] snap-center overflow-hidden rounded-[30px] bg-[#182719] shadow-[0_24px_70px_rgba(24,39,25,0.13)] sm:min-w-[430px] lg:min-h-0 lg:min-w-0 ${
                  index === 0
                    ? "lg:flex-[1.35]"
                    : index === 1
                      ? "lg:flex-1"
                      : "lg:flex-[0.9]"
                }`}
              >
                <img
                  src={card.image}
                  alt={`${card.title} — FLORA`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.055]"
                />

                {/* ფოტო დაბლა მუქდება ტექსტისთვის */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#0c160d]/90" />

                {/* ნომერი */}
                <div className="absolute left-6 top-6 flex items-center gap-3 text-[#EEF3DF] md:left-7 md:top-7">
                  <span className="text-sm font-medium tracking-[0.16em]">
                    {card.number}
                  </span>
                  <span className="h-px w-10 bg-[#EEF3DF]/45" />
                </div>

                {/* ქვედა ტექსტი */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <h3 className="text-4xl tracking-[-0.035em] text-white lg:text-[42px]">
                        {card.title}
                      </h3>

                      <p className="mt-3 max-w-[240px] text-sm leading-6 text-white/65">
                        {card.text}
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-label={`Learn more about ${card.title}`}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D8EDC8] text-xl text-[#182719] transition duration-500 group-hover:rotate-45 group-hover:scale-110"
                    >
                      →
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LeafIcon() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-[#182719]"
    >
      <path
        d="M11 39C20 31 28 22 36 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 29C14 28 10 24 9 18C15 18 20 22 20 29Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M27 21C22 18 21 13 23 8C29 10 31 15 27 21Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M30 19C35 18 39 20 41 25C36 27 31 25 30 19Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M16 34C12 34 8 32 6 28C11 26 15 29 16 34Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
