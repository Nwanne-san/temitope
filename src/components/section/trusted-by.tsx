import Image from "next/image";

const logos = [
  { src: "/americann.png", alt: "American Spaces Nigeria" },
  { src: "/DREAM.png", alt: "Dream Center Trybe" },
  { src: "/GOTNI.png", alt: "GOTNI Leadership Centre" },
  { src: "/performx.png", alt: "PerformX Summit" },
  { src: "/neccipr.png", alt: "NECCI PR Roundtable" },
];

export function TrustedBy() {
  return (
    <section aria-label="Trusted by" className="bg-white py-14 sm:py-20 border-y border-secondary/10">
      <div className="container mx-auto px-4 sm:px-10 flex flex-col gap-10">
        <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-secondary-2 font-sans text-center">
          Trusted by
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 sm:gap-x-16 gap-y-8">
          {logos.map((logo) => (
            <div
              key={logo.src}
              className="relative w-28 h-14 sm:w-36 sm:h-16"
              title={logo.alt}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="(max-width: 640px) 112px, 144px"
                className="object-contain brightness-0 opacity-60"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
