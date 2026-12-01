"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { resources, resourceTypeLabels, type ResourceType } from "@/data/resources";
import ResourceCard from "./resource-card";

type FilterKey = "all" | ResourceType;

const FILTER_ORDER: FilterKey[] = [
  "all",
  "course",
  "video",
  "article",
  "talk",
  "podcast",
  "download",
];

const filterLabels: Record<FilterKey, string> = {
  all: "All",
  ...resourceTypeLabels,
};

export default function ResourcesHub() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const featured = useMemo(() => resources.filter((r) => r.featured), []);

  const visible = useMemo(() => {
    if (filter === "all") return resources;
    return resources.filter((r) => r.type === filter);
  }, [filter]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
  });

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (emblaApi) emblaApi.reInit();
  }, [visible, emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <>
      {/* Start here ────────────────────────────────────────────── */}
      {featured.length > 0 && (
        <section className="border-b border-secondary/10">
          <div className="container mx-auto px-4 sm:px-10 py-14 xl:py-20">
            <div className="mb-8">
              <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-3">
                Start here
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl xl:text-4xl text-secondary leading-tight">
                New to Temitope&rsquo;s work?
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {featured.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Full library ─────────────────────────────────────────── */}
      <section>
        <div className="container mx-auto px-4 sm:px-10 py-14 xl:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans mb-3">
                The full library
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl xl:text-4xl text-secondary leading-tight">
                Filter by what you need.
              </h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous"
                onClick={scrollPrev}
                disabled={!canPrev}
                className="w-10 h-10 rounded-full border border-secondary/20 bg-white flex items-center justify-center text-secondary transition-all hover:border-primary hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-secondary/20 disabled:hover:text-secondary"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={scrollNext}
                disabled={!canNext}
                className="w-10 h-10 rounded-full border border-secondary/20 bg-white flex items-center justify-center text-secondary transition-all hover:border-primary hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-secondary/20 disabled:hover:text-secondary"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="flex overflow-x-auto pb-3 mb-10 gap-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Filter resources"
          >
            {FILTER_ORDER.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  className={`inline-flex shrink-0 items-center rounded-full px-4 py-2 text-xs font-sans font-medium tracking-wide transition-all duration-200 border ${
                    active
                      ? "bg-secondary text-white border-secondary"
                      : "bg-white text-secondary border-secondary/20 hover:border-secondary hover:text-secondary"
                  }`}
                >
                  {filterLabels[key]}
                </button>
              );
            })}
          </div>

          {visible.length === 0 ? (
            <p className="text-sm text-secondary/50 font-sans py-10">
              Nothing here yet. Check back soon.
            </p>
          ) : (
            <div className="relative -mx-4 sm:-mx-10">
              <div ref={emblaRef} className="overflow-hidden px-4 sm:px-10">
                <div className="flex gap-5">
                  {visible.map((r) => (
                    <div
                      key={r.id}
                      className="shrink-0 basis-[85%] sm:basis-[46%] lg:basis-[31%] xl:basis-[23.5%]"
                    >
                      <ResourceCard resource={r} variant="compact" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
