"use client";

import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

type Quote = { body: string; name: string; role: string; org: string };

const quotes: Quote[] = [
  {
    body: "Temitope crafts compelling brand identities and results-driven campaigns. Her innovative approach and strategic execution help businesses stand out and achieve growth.",
    name: "Ubongobong Akpan",
    role: "CEO",
    org: "Uby Jasper MediaLabs",
  },
  {
    body: "Her ability to decipher and distill complex ideas into a coherent narrative translates across every spectrum we work in.",
    name: "James Ameh",
    role: "CEO",
    org: "JPA Enterprise LLC",
  },
  {
    body: "A maestro when it comes to the branding game. Eye for detail, speed of precision and a doggedness that has carved her a real niche in the creative space.",
    name: "Enyinnaya Iroadumba",
    role: "Brand Connoisseur",
    org: "Beacon Media Limited",
  },
  {
    body: "Very detailed in understanding customer requirements, and very creative in execution towards the goals set. A collaborative person to work with.",
    name: "Olu Kosovo",
    role: "CEO",
    org: "Alphagravida",
  },
  {
    body: "A visionary in branding and marketing. Transformed our brand identity with campaigns that deliver real, measurable growth.",
    name: "Vivian Efajemue",
    role: "CEO",
    org: "VNK Resources",
  },
];

function Card({ q }: { q: Quote }) {
  return (
    <figure className="shrink-0 w-[300px] sm:w-[340px] bg-white border border-secondary/10 rounded-lg p-6 sm:p-7 relative">
      <span className="absolute top-4 left-5 font-serif text-primary text-3xl leading-none select-none">
        &ldquo;
      </span>
      <blockquote className="pt-6 font-sans text-secondary text-sm sm:text-[15px] leading-[1.65]">
        {q.body}
      </blockquote>
      <figcaption className="mt-5 pt-4 border-t border-secondary/10">
        <p className="font-sans text-secondary text-sm font-medium">{q.name}</p>
        <p className="font-sans text-secondary-2 text-xs mt-0.5">
          {q.role} &middot; {q.org}
        </p>
      </figcaption>
    </figure>
  );
}

function Row({ direction, speed, items }: { direction: "forward" | "backward"; speed: number; items: Quote[] }) {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start", watchDrag: false },
    [
      AutoScroll({
        speed,
        direction,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );
  const track = [...items, ...items, ...items, ...items];
  return (
    <div ref={emblaRef} className="overflow-hidden">
      <div className="flex gap-5">
        {track.map((q, i) => (
          <Card key={`${q.name}-${i}`} q={q} />
        ))}
      </div>
    </div>
  );
}

export function TestimonialWall() {
  const row1 = [quotes[0], quotes[1], quotes[2], quotes[3], quotes[4]];
  const row2 = [quotes[2], quotes[4], quotes[0], quotes[3], quotes[1]];

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-10 mb-10 sm:mb-14">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-4">
            Voices
          </p>
          <h2 className="font-serif font-semibold text-secondary text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
            What clients and leaders say.
          </h2>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="flex flex-col gap-5">
          <Row direction="forward" speed={0.6} items={row1} />
          <Row direction="backward" speed={0.5} items={row2} />
        </div>
      </div>
    </section>
  );
}
