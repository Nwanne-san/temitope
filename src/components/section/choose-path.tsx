import Link from "next/link";

const tiles = [
  {
    kicker: "For event planners",
    title: "Book her to speak",
    body: "Keynotes, fireside chats and workshops for your room.",
    href: "/contact",
  },
  {
    kicker: "For founders & CMOs",
    title: "Start a strategy conversation",
    body: "Brand positioning, naming, narrative, launch.",
    href: "/contact",
  },
  {
    kicker: "For readers",
    title: "Open the handbook",
    body: "Your Authentic Signature — on Selar, and free first chapter.",
    href: "/books",
  },
  {
    kicker: "For learners",
    title: "Join a cohort",
    body: "Brand Xperience programs — SPROUT, BrandUp and more.",
    href: "https://www.brandxperience.org",
    external: true,
  },
];

export function ChoosePath() {
  return (
    <section className="bg-lightGray py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-10">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-4">
            Why are you here?
          </p>
          <h2 className="font-serif font-semibold text-secondary text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
            Pick the door that fits.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t) => {
            const Inner = (
              <div className="group h-full bg-white p-7 sm:p-8 flex flex-col justify-between gap-6 min-h-[220px] relative overflow-hidden transition-all duration-300 hover:bg-secondary hover:text-white">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-sans text-primary mb-3 group-hover:text-lightGray transition-colors">
                    {t.kicker}
                  </p>
                  <h3 className="font-serif font-semibold text-xl sm:text-2xl leading-snug mb-2 transition-colors">
                    {t.title}
                  </h3>
                  <p className="font-sans text-sm text-secondary-2 group-hover:text-white/70 transition-colors">
                    {t.body}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em]">
                  Enter
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </div>
            );
            return t.external ? (
              <a
                key={t.title}
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                {Inner}
              </a>
            ) : (
              <Link key={t.title} href={t.href} className="block h-full">
                {Inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
