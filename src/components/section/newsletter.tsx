"use client";

import { useState, type FormEvent } from "react";

export function Newsletter() {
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
        body: JSON.stringify({ email, source: "home-newsletter" }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage(data?.message || "You're on the list.");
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
    <section className="bg-white py-20 sm:py-28 border-t border-secondary/10">
      <div className="container mx-auto px-4 sm:px-10">
        <div className="max-w-3xl flex flex-col gap-6">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans">
            Newsletter
          </p>
          <h2 className="font-serif font-semibold text-secondary text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
            Field notes on brand, delivered monthly.
          </h2>
          <p className="font-sans text-secondary-2 text-base sm:text-lg leading-relaxed max-w-xl">
            One short letter from Temitope. Case notes, stage photos, book chapters in progress.
          </p>
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-2 pt-2 max-w-lg">
            <div className="flex flex-col sm:flex-row gap-2 bg-white p-1.5 border border-secondary/20">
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
                className="inline-flex items-center justify-center bg-primary text-white font-sans text-xs sm:text-sm px-6 py-2.5 transition-colors hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
              >
                {status === "loading" ? "Sending…" : "Subscribe"}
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
          </form>
        </div>
      </div>
    </section>
  );
}
