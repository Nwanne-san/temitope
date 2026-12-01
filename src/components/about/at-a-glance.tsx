const facts = [
  { label: "Based in", value: "Abuja, Nigeria" },
  { label: "Available for", value: "Keynotes, workshops, strategy" },
  { label: "Industries", value: "Tech, fashion, real estate, healthcare, CPG" },
  { label: "Working since", value: "2010" },
];

export default function AtAGlance() {
  return (
    <section className="container mx-auto px-4 lg:px-10 pt-8 pb-16 sm:pt-12 sm:pb-20">
      <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-secondary/15">
        {facts.map((f) => (
          <div
            key={f.label}
            className="flex flex-col gap-2 py-6 lg:py-8 lg:px-6 lg:border-r lg:last:border-r-0 border-secondary/15"
          >
            <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-secondary-2">
              {f.label}
            </dt>
            <dd className="font-serif text-secondary text-base sm:text-lg leading-snug">
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
