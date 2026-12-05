"use client";

import { motion } from "framer-motion";

const beats = [
  {
    n: "01",
    title: "Define your values",
    body: "Signature starts with knowing what you stand for. Not slogans — the beliefs that would outlive any campaign.",
  },
  {
    n: "02",
    title: "Communicate with clarity",
    body: "A brand without story is an empty shell. Clear language, consistent voice, one true line that cuts through.",
  },
  {
    n: "03",
    title: "Consistently deliver",
    body: "What you promise is what people remember. Every touchpoint, every quarter, the same recognisable thing.",
  },
];

export function Framework() {
  return (
    <section className="bg-lightGray py-20 sm:py-28 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-10">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-4">
            The signature framework
          </p>
          <h2 className="font-serif font-semibold text-secondary text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
            How I think about brand.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {beats.map((b, i) => (
            <motion.article
              key={b.n}
              className="relative bg-white p-7 sm:p-8 flex flex-col gap-5 min-h-[220px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <span className="font-serif text-primary text-xl tracking-wider">
                {b.n}
              </span>
              <h3 className="font-serif font-semibold text-secondary text-xl sm:text-2xl leading-snug">
                {b.title}
              </h3>
              <p className="font-sans text-secondary-2 text-sm sm:text-base leading-relaxed">
                {b.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
