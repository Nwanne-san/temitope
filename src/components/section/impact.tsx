const stats = [
  {
    value: "2,000+",
    label: "Trained across 22 states in 6 weeks",
    source: "American Spaces Nigeria, 2023",
  },
  {
    value: "~700",
    label: "University students mentored",
    source: "Babcock, Ibadan, OAU",
  },
  {
    value: "20,000+",
    label: "Brand Xperience community members",
    source: "brandxperience.org",
  },
  {
    value: "10+",
    label: "Countries reached through talks",
    source: "2021 – present",
  },
];

export function Impact() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-10">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-4">
            Impact
          </p>
          <h2 className="font-serif font-semibold text-secondary text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
            Numbers that stand on their own.
          </h2>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8">
          {stats.map((s) => (
            <div key={s.value} className="flex flex-col gap-3 border-t border-secondary/15 pt-6">
              <dt className="font-serif font-medium text-secondary text-5xl sm:text-6xl leading-none tracking-tight">
                {s.value}
              </dt>
              <dd className="font-sans text-secondary text-sm sm:text-base leading-snug">
                {s.label}
              </dd>
              <p className="text-[11px] uppercase tracking-[0.18em] text-secondary-2 font-sans">
                {s.source}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
