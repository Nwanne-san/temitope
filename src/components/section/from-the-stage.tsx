"use client";

import Image from "next/image";
import Link from "next/link";

export function FromTheStage() {
  return (
    <section className="relative bg-zinc-900 text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/stage/keynote-1920.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-50"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/70 to-zinc-900/40" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-10 py-28 sm:py-40 lg:py-48">
        <div className="max-w-2xl flex flex-col gap-6">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans">
            From the stage
          </p>
          <h2 className="font-serif font-semibold text-white text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
            On stages in <span className="text-primary italic">10+ countries.</span>
          </h2>
          <p className="font-sans text-white/80 text-base sm:text-lg leading-relaxed max-w-xl">
            Keynotes, fireside chats and workshops for founders, marketing teams and student
            communities. Topics span personal branding, African brand identity, and the craft of
            strategic storytelling.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-primary text-white font-sans text-sm px-6 py-3.5 rounded-tl-3xl transition-all duration-200 hover:bg-white hover:text-primary hover:scale-[1.015]"
            >
              Book Temitope for your event
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </Link>
          </div>
          <p className="pt-6 text-[11px] uppercase tracking-[0.18em] text-white/50 font-sans">
            TEDx Samaru &middot; NECCI PR Roundtable &middot; PerformX Summit &middot; Upgrade Marketing &middot; MYFICON
          </p>
        </div>
      </div>
    </section>
  );
}
