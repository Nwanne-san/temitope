import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ResourceCard as ResourceCardType } from "@/data/resources";

interface Props {
  resource: ResourceCardType;
  variant?: "default" | "compact";
}

export default function ResourceCard({ resource, variant = "default" }: Props) {
  const { title, description, ctaLabel, url, external, meta, comingSoon, image, imageAlt } =
    resource;

  const base =
    "group relative flex flex-col rounded-lg border border-secondary/10 bg-white h-full overflow-hidden transition-colors duration-200 hover:border-primary/40";

  const inner = (
    <>
      {image && (
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-lightGray/40">
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            sizes={variant === "compact" ? "320px" : "(max-width: 768px) 100vw, 33vw"}
            className={`object-cover ${comingSoon ? "opacity-70" : ""}`}
          />
          {comingSoon && (
            <div className="absolute inset-0 flex items-center justify-center bg-secondary/40">
              <span className="text-[0.65rem] font-sans font-medium tracking-[0.3em] uppercase text-white px-3 py-1 border border-white/50">
                Coming soon
              </span>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col justify-between flex-1 gap-4 p-5">
        <div className="space-y-2.5">
          <h3 className="font-serif text-lg sm:text-xl text-secondary leading-snug line-clamp-2">
            {title}
          </h3>
          <p className="text-sm text-secondary/65 font-sans leading-relaxed line-clamp-2">
            {description}
          </p>
          {meta && (
            <p className="text-[10px] tracking-[0.2em] uppercase text-secondary/40 font-sans pt-1">
              {meta}
            </p>
          )}
        </div>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-sans font-medium uppercase tracking-[0.18em] transition-colors ${
            comingSoon ? "text-secondary/40" : "text-primary group-hover:text-secondary"
          }`}
        >
          {ctaLabel}
          {!comingSoon && <ArrowUpRight className="h-3.5 w-3.5" />}
        </span>
      </div>
    </>
  );

  if (!url || comingSoon) {
    return <div className={`${base} opacity-95`}>{inner}</div>;
  }

  if (external) {
    return (
      <a href={url} target="_blank" rel="noreferrer" className={base}>
        {inner}
      </a>
    );
  }

  return (
    <a href={url} className={base}>
      {inner}
    </a>
  );
}
