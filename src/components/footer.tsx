"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaFacebookF,
  FaTiktok,
} from "react-icons/fa6";

const year = new Date().getFullYear();

const socials = [
  {
    href: "https://www.linkedin.com/in/temitoperuthjacob?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    icon: FaLinkedinIn,
    label: "LinkedIn",
    hover: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]",
  },
  {
    href: "https://www.instagram.com/brandingqueen2?igsh=Z2pia3F4eXZ4ZnRj",
    icon: FaInstagram,
    label: "Instagram",
    hover: "hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]",
  },
  {
    href: "https://x.com/thebrand_queen?s=11&t=s_pVVBco_gTAYdv-a-BSew",
    icon: FaXTwitter,
    label: "X",
    hover: "hover:bg-black hover:text-white hover:border-black",
  },
  {
    href: "https://youtube.com/@thebranding_queen?si=huxVKdlZKb6NDpFY",
    icon: FaYoutube,
    label: "YouTube",
    hover: "hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]",
  },
  {
    href: "https://www.tiktok.com/@thebranding.queen?_t=ZM-8uhkYvLIXYb&_r=1",
    icon: FaTiktok,
    label: "TikTok",
    hover: "hover:bg-black hover:text-[#25F4EE] hover:border-black",
  },
  {
    href: "https://www.facebook.com/profile.php?id=61574652656986&mibextid=kFxxJD",
    icon: FaFacebookF,
    label: "Facebook",
    hover: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-zinc-900 text-white/80 pt-24 sm:pt-32 pb-6">
      {/* Watermark sits across the lower half of the footer; content sits on top */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 -bottom-4 sm:-bottom-6 w-full overflow-hidden select-none pointer-events-none z-0"
      >
        <p
          className="font-serif italic font-semibold text-white/[0.08] leading-[0.85] text-center tracking-tight whitespace-nowrap"
          style={{ fontSize: "clamp(110px, 22vw, 300px)" }}
        >
          Temitope
        </p>
      </div>
      <div className="container mx-auto px-4 sm:px-10 relative z-10">
        <motion.div
          className="mb-10 flex flex-col"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-white/60 uppercase tracking-[0.25em] text-[11px] font-sans mb-4 text-center sm:text-left">
            Have a project? Get in touch.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end text-center sm:text-left gap-4">
            <a
              href="mailto:hi@temitoperuthjacob.com"
              className="font-serif text-xl sm:text-3xl lg:text-4xl font-semibold text-white break-all sm:break-normal hover:text-primary transition-colors"
            >
              hi@temitoperuthjacob.com
            </a>
            <Link href="/contact">
              <button className="group inline-flex items-center gap-2 bg-primary text-white font-sans text-sm px-6 py-3 rounded-br-2xl transition-all duration-200 hover:bg-white hover:text-primary">
                Book Temitope
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </button>
            </Link>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 py-10 border-t border-white/10">
          <div>
            <Image
              src="/TRJ 2 Logo New.png"
              alt="Temitope Ruth Jacob"
              width={120}
              height={40}
              className="mb-4"
            />
            <p className="text-sm text-white/55 font-sans leading-relaxed max-w-sm">
              Brand strategy, storytelling and speaking for founders, executives and
              purpose-led organisations across Africa.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-base mb-4 text-white">Contact</h3>
            <div className="space-y-3 text-white/55 font-sans text-sm">
              <p>Abuja, Nigeria</p>
              <div>
                <p className="text-white/35 text-[11px] uppercase tracking-[0.18em] mb-0.5">
                  General
                </p>
                <a
                  href="mailto:hi@temitoperuthjacob.com"
                  className="hover:text-white transition-colors break-all"
                >
                  hi@temitoperuthjacob.com
                </a>
              </div>
              <div>
                <p className="text-white/35 text-[11px] uppercase tracking-[0.18em] mb-0.5">
                  Books
                </p>
                <a
                  href="mailto:books@temitoperuthjacob.com"
                  className="hover:text-white transition-colors break-all"
                >
                  books@temitoperuthjacob.com
                </a>
              </div>
              <div>
                <p className="text-white/35 text-[11px] uppercase tracking-[0.18em] mb-0.5">
                  Speaking
                </p>
                <a
                  href="mailto:events@temitoperuthjacob.com"
                  className="hover:text-white transition-colors break-all"
                >
                  events@temitoperuthjacob.com
                </a>
              </div>
              <div>
                <p className="text-white/35 text-[11px] uppercase tracking-[0.18em] mb-0.5">
                  Phone
                </p>
                <p>
                  <a href="tel:+2349076787419" className="hover:text-white transition-colors">
                    0907 678 7419
                  </a>
                  <span className="text-white/25 px-1.5">·</span>
                  <a href="tel:+2348183135120" className="hover:text-white transition-colors">
                    0818 313 5120
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-base mb-4 text-white">Follow</h3>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/5 text-white/80 transition-all duration-200 ${s.hover}`}
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex flex-col md:flex-row justify-between items-center gap-3 pt-4 pb-6 border-t border-white/10 text-xs text-white/40 font-sans">
          <p className="text-center sm:text-start">
            © {year} Temitope Ruth-Jacob. All rights reserved. Designed by{" "}
            <Link
              href="https://eleganceinspired.org/technology"
              target="_blank"
              className="text-primary hover:text-primary/80"
            >
              Elegance Inspired Technology
            </Link>
            .
          </p>
          <Link href="/privacy" className="hover:text-white/80">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
