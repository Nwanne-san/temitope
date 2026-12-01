const education = [
  {
    school: "Rome Business School",
    degree: "MSc Marketing and Sales",
    place: "Rome, Italy",
  },
  {
    school: "Ahmadu Bello University",
    degree: "BSc Human Anatomy",
    place: "Zaria, Nigeria",
  },
];

const certifications = [
  {
    school: "London School of Business Administration",
    degree: "Brand Management",
    place: "London, UK",
  },
  {
    school: "London School of Business Administration",
    degree: "Digital Marketing",
    place: "London, UK",
  },
  {
    school: "Agillant Group",
    degree: "Agile / Scrum Project Management",
    place: "North Carolina, USA",
  },
];

type Credential = (typeof education)[number];

function Row({ item }: { item: Credential }) {
  return (
    <li className="flex flex-col gap-1 py-6 border-b border-secondary/15 last:border-b-0">
      <p className="font-serif text-secondary font-semibold text-lg sm:text-xl leading-snug">
        {item.school}
      </p>
      <p className="font-sans text-secondary text-sm sm:text-base">{item.degree}</p>
      <p className="font-sans text-secondary-2 text-xs uppercase tracking-[0.18em]">
        {item.place}
      </p>
    </li>
  );
}

export default function Education() {
  return (
    <section className="container mx-auto px-4 lg:px-10 py-20 md:py-24">
      <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-24 self-start">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-4">
            Credentials
          </p>
          <h2 className="font-serif font-semibold text-secondary text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
            Education &amp; certifications.
          </h2>
          <p className="mt-6 font-sans text-sm text-secondary-2 leading-relaxed max-w-sm">
            Formal training across marketing, brand management and project leadership
            &mdash; from Zaria to Rome to London.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-secondary-2 mb-2 pb-4 border-b border-secondary/20">
              Education
            </h3>
            <ol>
              {education.map((item) => (
                <Row key={item.school + item.degree} item={item} />
              ))}
            </ol>
          </div>
          <div>
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] text-secondary-2 mb-2 pb-4 border-b border-secondary/20">
              Certifications
            </h3>
            <ol>
              {certifications.map((item) => (
                <Row key={item.school + item.degree} item={item} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
