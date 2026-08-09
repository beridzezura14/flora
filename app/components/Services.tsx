"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

const services = [
  {
    number: "01",
    title: "ბაღის დიზაინი",
    text: "სივრცის კონცეფცია, ზონირება და მცენარეების ჰარმონიული განაწილება.",
    color: "bg-[#d8edc8]",
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=85",
    shape: "rounded-[42%_58%_38%_62%/55%_40%_60%_45%]",
  },
  {
    number: "02",
    title: "მცენარეთა სტილიზაცია",
    text: "სახლისა და ბიზნესისთვის გარემოზე მორგებული მცენარეული კომპოზიციები.",
    color: "bg-[#efc7bd]",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85",
    shape: "rounded-[61%_39%_55%_45%/38%_58%_42%_62%]",
  },
  {
    number: "03",
    title: "სეზონური მოვლა",
    text: "სეზონური განახლება და მოვლის მარტივი, მდგრადი გეგმა.",
    color: "bg-[#f1d98b]",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=85",
    shape: "rounded-[48%_52%_65%_35%/62%_38%_62%_38%]",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative min-h-screen w-full shrink-0 overflow-hidden bg-[#f6efe4] text-[#162316] md:h-screen md:w-screen">
      <SectionHeader theme="light" />

      <div className="animate-organic-float pointer-events-none absolute -left-24 bottom-[-10rem] h-96 w-96 rounded-[58%_42%_35%_65%/46%_55%_45%_54%] bg-[#d8edc8]/70" />
      <div className="animate-organic-float-reverse pointer-events-none absolute -right-16 top-20 h-64 w-64 rounded-[40%_60%_66%_34%/55%_38%_62%_45%] border border-[#162316]/10" />

      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 pb-14 pt-28 sm:px-8 md:h-full md:min-h-0 md:px-20 md:pb-10 md:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="grid items-end gap-6 md:grid-cols-[1.15fr_0.85fr]"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-[70%_30%_65%_35%] bg-[#6c7f5d]" />
              <p className="font-caps text-xs uppercase tracking-[0.3em] text-[#6c7f5d]">
                რას ვქმნით
              </p>
            </div>
            <h2 className="max-w-3xl text-5xl font-caps leading-[1] tracking-[-0.06em] md:text-6xl">
              ცარიელი სივრციდან
              <span className="block text-[#6c7f5d]">
                სიცოცხლით სავსე ბაღამდე.
              </span>
            </h2>
          </div>

          <p className="max-w-lg text-base leading-7 text-[#5d6a54] md:pb-2 md:text-lg md:leading-8">
            იდეიდან ყოველდღიურ მოვლამდე — ვქმნით ბუნებრივ სივრცეებს, რომლებიც
            სეზონებთან ერთად იზრდება და იცვლება.
          </p>
        </motion.div>

        <div className="mt-9 grid gap-4 md:mt-12 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 32, scale: 0.94, rotate: -1.2 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: false, amount: 0.12 }}
              transition={{
                duration: 0.55,
                delay: index * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative min-h-[19rem] overflow-hidden rounded-[2rem] border border-[#162316]/10 bg-white/55 p-6 shadow-[0_24px_60px_rgba(22,35,22,0.08)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(22,35,22,0.14)] md:min-h-[20rem] md:p-7"
            >
              <div
                className={`absolute -right-10 -top-12 h-44 w-44 rounded-[62%_38%_48%_52%/38%_62%_38%_62%] ${service.color} transition duration-700 group-hover:scale-125 group-hover:rotate-12`}
              />

              <div
                className={`absolute right-5 top-5 h-36 w-[46%] overflow-hidden ${service.shape} md:h-40`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#162316]/5" />
              </div>

              <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#162316]/15 text-xs font-black tracking-[0.12em] text-[#6c7f5d]">
                {service.number}
              </span>

              <div className="absolute inset-x-6 bottom-6 md:inset-x-7 md:bottom-7">
                <span className="mb-4 block h-px w-12 bg-[#162316]/25 transition-all duration-500 group-hover:w-20" />
                <h3 className="font-caps text-2xl md:text-3xl">
                {service.title}
                </h3>
                <p className="mt-3 max-w-[85%] text-sm leading-6 text-[#5d6a54] md:text-[15px]">
                  {service.text}
                </p>
              </div>

              <span className="absolute bottom-7 right-7 flex h-10 w-10 items-center justify-center rounded-full bg-[#162316] text-lg text-white transition duration-500 group-hover:rotate-45 group-hover:scale-110">
                →
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
