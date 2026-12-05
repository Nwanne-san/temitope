"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Case = {
  tag: string;
  client: string;
  outcome: string;
  image: string;
  href: string;
  year: string;
};

const cases: Case[] = [
  {
    tag: "Public Sector",
    client: "American Spaces Nigeria",
    outcome: "2,000+ professionals trained across 22 states in a six-week residency.",
    image: "/images/stage/workshop-1280.webp",
    href: "/about#projects",
    year: "2023",
  },
  {
    tag: "Summit",
    client: "PerformX Summit",
    outcome: "Keynote on bridging the strategy–execution gap for Africa's marketing leaders.",
    image: "/images/stage/keynote-1280.webp",
    href: "/about#projects",
    year: "2025",
  },
  {
    tag: "Convening",
    client: "NECCI PR Roundtable",
    outcome: "Women in Technology panel: a national conversation on breaking barriers.",
    image: "/images/fireside/fireside-chat-1280.webp",
    href: "/about#projects",
    year: "2024",
  },
];

export function FeaturedWork() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-4">
              Featured work
            </p>
            <h2 className="font-serif font-semibold text-secondary text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
              Where brand meets the room.
            </h2>
          </div>
          <Link
            href="/about#projects"
            className="shrink-0 inline-flex items-center gap-2 font-sans text-sm text-secondary hover:text-primary transition-colors group"
          >
            View all projects
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {cases.map((c, i) => (
            <motion.div
              key={c.client}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link href={c.href} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden mb-4 bg-secondary/5">
                  <Image
                    src={c.image}
                    alt={`${c.client}, ${c.year}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-all duration-500 grayscale group-hover:grayscale-0"
                  />
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-primary">
                    {c.tag}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-secondary-2">
                    {c.year}
                  </span>
                </div>
                <h3 className="font-serif font-semibold text-secondary text-xl sm:text-2xl mb-2 group-hover:text-primary transition-colors">
                  {c.client}
                </h3>
                <p className="font-sans text-secondary-2 text-sm leading-relaxed">
                  {c.outcome}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
