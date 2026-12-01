const principles = [
  {
    title: "Strategy before design.",
    body: "The brief precedes the brush. Positioning, audience, and promise come first; identity work is the output, not the starting point.",
  },
  {
    title: "Named, not generic.",
    body: "If a sentence could belong to another brand, it goes. Every line earns its place by sounding like you and no one else.",
  },
  {
    title: "Africa on its own terms.",
    body: "Not an echo of the West. The strongest African brands are rooted in their own culture, language and lens.",
  },
  {
    title: "Measured by consistency.",
    body: "Brand is a promise you keep. Every quarter, every touchpoint, the same recognisable thing.",
  },
];

export default function HowIWork() {
  return (
    <section className="container mx-auto px-4 lg:px-10 py-20 md:py-24">
      <div className="max-w-2xl mb-12">
        <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-4">
          How I work
        </p>
        <h2 className="font-serif font-semibold text-secondary text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
          Four principles.
        </h2>
      </div>
      <ol className="grid sm:grid-cols-2 gap-x-10 gap-y-10 lg:gap-y-14">
        {principles.map((p, i) => (
          <li key={p.title} className="flex flex-col gap-3">
            <span className="font-serif text-primary text-lg tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-serif font-semibold text-secondary text-xl sm:text-2xl leading-snug">
              {p.title}
            </h3>
            <p className="font-sans text-secondary-2 text-base leading-relaxed max-w-md">
              {p.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
