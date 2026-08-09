"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const seasons = [
  {
    number: "01",
    name: "გაზაფხული",
    months: "მარტი — მაისი",
    task: "დარგვა და განახლება",
    text: "ნიადაგის მომზადება და ახალი მცენარეების დარგვა.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=90",
    color: "bg-[#d8edc8]",
  },
  {
    number: "02",
    name: "ზაფხული",
    months: "ივნისი — აგვისტო",
    task: "მორწყვა და დაცვა",
    text: "ტენიანობის კონტროლი და მცენარეების მზისგან დაცვა.",
    image:
      "https://images.unsplash.com/photo-1471879832106-c7ab9e0cee23?auto=format&fit=crop&w=900&q=90",
    color: "bg-[#f1d98b]",
  },
  {
    number: "03",
    name: "შემოდგომა",
    months: "სექტემბერი — ნოემბერი",
    task: "გასხვლა და მომზადება",
    text: "ფორმის გასწორება და ნიადაგის სეზონური გამდიდრება.",
    image:
      "https://images.unsplash.com/photo-1509838174235-432f709c7bfd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8QXV0dW1ufGVufDB8fDB8fHww",
    color: "bg-[#efc7bd]",
  },
  {
    number: "04",
    name: "ზამთარი",
    months: "დეკემბერი — თებერვალი",
    task: "დასვენება და დაგეგმვა",
    text: "მცენარეების დაცვა და ახალი სეზონის გააზრება.",
    image:
      "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=900&q=90",
    color: "bg-[#cbd8d1]",
  },
];

export default function CareCalendar() {
  return (
    <section id="care" className="relative min-h-screen w-full shrink-0 overflow-hidden bg-[#182719] text-white md:h-screen md:w-screen">
      <SectionHeader theme="dark" />

      <div className="animate-soft-pulse pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full border border-white/10" />
      <div className="animate-organic-float-reverse pointer-events-none absolute -bottom-40 right-20 h-96 w-96 rounded-[58%_42%_65%_35%/42%_58%_42%_58%] bg-[#d8edc8]/[0.05]" />

      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 pb-16 pt-28 sm:px-8 md:h-full md:min-h-0 md:px-20 md:pb-10 md:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-[65%_35%_58%_42%] bg-[#d8edc8]" />
              <p className="font-caps text-xs tracking-[0.3em] text-[#d8edc8]">
                მოვლის კალენდარი
              </p>
            </div>
            <h2 className="font-caps max-w-3xl text-5xl leading-[0.95] tracking-[-0.045em] md:text-6xl">
              ბაღის ერთი წელი
              <span className="block text-[#d8edc8]">ოთხ სეზონად</span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-7 text-white/50">
            მოვლის სწორი რიტმი ბაღს მთელი წლის განმავლობაში ჯანმრთელსა და
            ცოცხალს ინარჩუნებს.
          </p>
        </motion.div>

        <div className="relative mt-9 md:mt-11">
          <div className="absolute left-[6%] right-[6%] top-5 hidden h-px bg-white/15 md:block" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.12 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.055 } },
            }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-4"
          >
            {seasons.map((season) => (
              <motion.article
                key={season.number}
                variants={{
                  hidden: { opacity: 0, y: 32, scale: 0.94, rotate: -1.2 },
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
                className="group relative pt-0 md:pt-12"
              >
                <span
                  className={`absolute left-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#182719] text-[11px] font-black text-[#182719] md:left-1/2 md:top-0 md:-translate-x-1/2 ${season.color}`}
                >
                  {season.number}
                </span>

                <div className="relative h-[16rem] overflow-hidden rounded-[1.75rem] md:h-[18rem]">
                  <img
                    src={season.image}
                    alt={season.name}
                    className="absolute inset-0 h-full w-full object-cover transition duration-1000 ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-[#101a11]/90" />

                  <span className="absolute left-5 top-5 rounded-full bg-[#182719]/75 px-3 py-2 text-[10px] tracking-[0.12em] text-white/70 backdrop-blur">
                    {season.months}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                    <h3 className="font-caps text-2xl md:text-3xl">
                      {season.name}
                    </h3>
                    <p className="mt-2 text-sm font-bold text-[#d8edc8]">
                      {season.task}
                    </p>
                    <p className="mt-2 hidden text-xs leading-5 text-white/50 lg:block">
                      {season.text}
                    </p>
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
