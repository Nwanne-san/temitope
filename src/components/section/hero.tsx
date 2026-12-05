"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const socials = [
  {
    href: "https://www.linkedin.com/in/temitoperuthjacob",
    icon: FaLinkedinIn,
    label: "LinkedIn",
    hover: "hover:text-[#0A66C2]",
  },
  {
    href: "https://www.instagram.com/brandingqueen2",
    icon: FaInstagram,
    label: "Instagram",
    hover: "hover:text-[#E4405F]",
  },
  {
    href: "https://x.com/thebrand_queen",
    icon: FaXTwitter,
    label: "X",
    hover: "hover:text-black",
  },
  {
    href: "https://youtube.com/@thebranding_queen",
    icon: FaYoutube,
    label: "YouTube",
    hover: "hover:text-[#FF0000]",
  },
  {
    href: "https://www.facebook.com/profile.php?id=61574652656986",
    icon: FaFacebookF,
    label: "Facebook",
    hover: "hover:text-[#1877F2]",
  },
  {
    href: "https://www.tiktok.com/@thebranding.queen",
    icon: FaTiktok,
    label: "TikTok",
    hover: "hover:text-black",
  },
];

export function Hero() {
  return (
    <section className="relative bg-white pt-8 pb-16 sm:pb-24">
      <div className="container mx-auto px-4 sm:px-10 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
        <motion.div
          className="flex flex-col gap-7"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-primary font-sans">
            Brand Strategist &middot; Speaker &middot; Author
          </p>

          <h1 className="font-serif font-semibold text-secondary text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
            I shape how African brands{" "}
            <span className="text-primary italic">show up, grow and succeed.</span>
          </h1>

          <p className="text-base sm:text-lg text-secondary-2 font-sans max-w-xl leading-relaxed">
            Brand strategy, storytelling and speaking for founders, executives and purpose-led
            organisations across Africa.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link href="/contact" className="w-full sm:w-auto">
              <button className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-white font-sans text-sm px-6 py-3.5 rounded-tl-3xl transition-all duration-200 hover:bg-primary/90 hover:scale-[1.015]">
                Start a brand conversation
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </button>
            </Link>
            <Link href="/books" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto inline-flex items-center justify-center bg-lightGray text-secondary font-sans text-sm px-6 py-3.5 rounded-br-3xl transition-all duration-200 hover:bg-primary hover:text-white hover:scale-[1.015]">
                Open the handbook
              </button>
            </Link>
          </div>

          <div className="flex items-center gap-4 pt-4 text-secondary">
            <span className="text-xs uppercase tracking-[0.18em] font-sans text-secondary-2">
              Follow
            </span>
            <span className="h-px w-10 bg-secondary-2/40" />
            <div className="flex items-center gap-5">
              {socials.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-secondary-2 transition-colors duration-200 ${s.hover}`}
                >
                  <s.icon size={20} />
                </Link>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[360px]"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          <div className="absolute -top-5 -right-5 w-24 h-24 sm:w-28 sm:h-28 pointer-events-none hidden sm:block z-0">
            <Image
              src="/icon-two.png"
              alt=""
              width={140}
              height={140}
              className="opacity-25"
            />
          </div>
          <Image
            src="/hero-profile.png"
            alt="Temitope Ruth Jacob"
            width={653}
            height={1116}
            sizes="(max-width: 1024px) 80vw, 360px"
            className="relative z-10 w-full h-auto object-contain object-top"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
