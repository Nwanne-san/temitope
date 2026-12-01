"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";

export function BookPitch() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "book-chapter" }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage(data?.message || "Check your inbox — the first chapter is on its way.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data?.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <section className="bg-lightGray py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-10 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1 relative mx-auto w-full max-w-[380px]">
          <div className="relative aspect-[3/4] rotate-[-4deg]">
            <Image
              src="/evolve-standing.jpg"
              alt="Your Authentic Signature — a personal branding handbook by Temitope Ruth Jacob"
              fill
              sizes="(max-width: 1024px) 80vw, 380px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2 flex flex-col gap-6">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans">
            The handbook
          </p>
          <h2 className="font-serif font-semibold text-secondary text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
            Your Authentic Signature.
          </h2>
          <p className="font-sans text-secondary text-base sm:text-lg leading-relaxed max-w-xl">
            A personal branding handbook for the professional at a pivot. Less hustle template,
            more field notes from fifteen years of helping founders and executives find their
            true line.
          </p>

          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-2 pt-2 max-w-md">
            <div className="flex flex-col sm:flex-row gap-2 bg-white p-1.5 border border-secondary/15">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === "loading"}
                placeholder="you@brand.com"
                aria-label="Email address"
                className="bg-transparent px-3 py-2.5 flex-1 min-w-0 font-sans text-sm text-secondary placeholder:text-secondary-2/60 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={status === "loading" || !email}
                className="inline-flex items-center justify-center bg-primary text-white font-sans text-xs sm:text-sm px-5 py-2.5 transition-colors hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
              >
                {status === "loading" ? "Sending…" : "Read chapter one"}
              </button>
            </div>
            {message && (
              <p
                role={status === "error" ? "alert" : "status"}
                className={`text-xs font-sans ${status === "error" ? "text-primary" : "text-secondary-2"}`}
              >
                {message}
              </p>
            )}
            <p className="text-sm sm:text-base font-sans text-secondary pt-2">
              Or{" "}
              <Link
                href="/books"
                className="underline underline-offset-4 decoration-primary/40 hover:decoration-primary hover:text-primary transition-colors"
              >
                get the full book
              </Link>
              .
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
