"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const mobileMenuVariants = {
  closed: {
    x: "-100%",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 40,
    },
  },
  open: {
    x: "0%",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 40,
    },
  },
};

const overlayVariants = {
  closed: {
    opacity: 0,
    transition: {
      duration: 0.2,
    },
  },
  open: {
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
};

const menuItemVariants = {
  closed: {
    opacity: 0,
    x: -20,
  },
  open: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
    },
  },
};

type NavbarProps = {
  /** Transparent nav for full-bleed media heroes (e.g. /books video). */
  variant?: "default" | "overMedia";
};

export default function Navbar({ variant = "default" }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const overMedia = variant === "overMedia";

  const isActivePath = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navItems: { label: string; href: string; external?: boolean }[] = [
    { label: "About", href: "/about" },
    { label: "Books", href: "/books" },
    {
      label: "BrandX Community",
      href: "https://www.brandxperience.org",
      external: true,
    },
    { label: "Resources", href: "/resources" },
  ];

  const linkIdle = overMedia
    ? "text-white/90 hover:text-white"
    : "text-secondary hover:text-primary";
  const linkActive = overMedia
    ? "text-white font-medium"
    : "text-primary font-medium";

  return (
    <div
      className={cn(
        overMedia ? "bg-transparent absolute inset-x-0 top-0 z-30" : "bg-white"
      )}
    >
      <motion.nav
        className="mx-auto container relative px-4 py-6 sm:px-10 flex justify-between items-center font-sans"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Link href="/" className="z-10">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={overMedia ? "/TRJ logo white.png" : "/TRJ Logo MAIN.png"}
              alt="Temitope Ruth Jacob"
              width={120}
              height={40}
            />
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden text-sm xl:flex items-center gap-8 font-serif uppercase tracking-wide">
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "transition-all duration-300 relative hover:scale-105",
                  linkIdle
                )}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-all duration-300 relative hover:scale-105",
                  isActivePath(item.href) ? linkActive : linkIdle
                )}
              >
                {item.label}
                {isActivePath(item.href) && (
                  <motion.span
                    className={cn(
                      "absolute -bottom-2 left-0 w-full h-0.5",
                      overMedia ? "bg-white" : "bg-primary"
                    )}
                    layoutId="activeTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            )
          )}
        </div>

        <div className="flex items-center gap-3">
          <Link href="/contact">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className={cn(
                  "duration-300 px-4 text-xs py-2 sm:text-sm rounded-br-2xl font-sans shadow-sm",
                  overMedia
                    ? "bg-white text-secondary hover:bg-primary hover:text-white border border-white"
                    : "bg-primary text-white hover:bg-white hover:text-primary border border-primary"
                )}
              >
                Book Temitope
              </Button>
            </motion.div>
          </Link>

          <motion.button
            className={cn(
              "xl:hidden z-10",
              overMedia ? "text-white" : "text-secondary"
            )}
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="fixed top-0 left-0 h-full w-[75%] sm:w-[60%] max-w-xs bg-white shadow-lg p-6 z-50 font-sans"
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <div className="flex justify-between items-center">
                <Link
                  href="/"
                  className="z-10"
                  onClick={() => setIsOpen(false)}
                >
                  <Image
                    src="/trj logo.png"
                    alt="Temitope Ruth Jacob"
                    width={120}
                    height={40}
                  />
                </Link>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="p-1"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X
                    size={24}
                    className="text-primary hover:text-gray-800 transition-colors"
                  />
                </motion.button>
              </div>

              <motion.div
                className="flex flex-col gap-6 mt-6 font-serif uppercase tracking-wide"
                initial="closed"
                animate="open"
                variants={{
                  open: {
                    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
                  },
                }}
              >
                {navItems.map((item) => (
                  <motion.div key={item.href} variants={menuItemVariants}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors text-start relative pl-2 block text-secondary hover:text-primary"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className={`transition-colors text-start relative pl-2 block ${
                          isActivePath(item.href)
                            ? "text-primary font-medium"
                            : "text-secondary hover:text-primary"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                        {isActivePath(item.href) && (
                          <span className="absolute -bottom-1 left-2 w-8 h-0.5 bg-primary rounded-full"></span>
                        )}
                      </Link>
                    )}
                  </motion.div>
                ))}
                <motion.div variants={menuItemVariants}>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className={`transition-colors text-start relative pl-2 block ${
                      isActivePath("/contact")
                        ? "text-primary font-medium"
                        : "text-secondary hover:text-primary"
                    }`}
                  >
                    Book Temitope
                    {isActivePath("/contact") && (
                      <span className="absolute -bottom-1 left-2 w-8 h-0.5 bg-primary rounded-full"></span>
                    )}
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-40"
              onClick={() => setIsOpen(false)}
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
            />
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
