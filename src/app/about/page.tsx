import AtAGlance from "@/components/about/at-a-glance";
import Education from "@/components/about/education";
import HeroSection from "@/components/about/hero";
import HowIWork from "@/components/about/how-i-work";
import NigeriaPov from "@/components/about/nigeria-pov";
import RecentProjects from "@/components/about/projects";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Link from "next/link";

export default function AboutUs() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <HeroSection />
        <AtAGlance />
        <RecentProjects />
        <Education />
        <HowIWork />
        <NigeriaPov />

        <section className="container mx-auto px-4 lg:px-10 py-20 md:py-24">
          <div className="max-w-3xl flex flex-col gap-6">
            <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-primary font-sans">
              Work with Temitope
            </p>
            <h2 className="font-serif font-semibold text-secondary text-3xl md:text-4xl lg:text-5xl leading-[1.1] tracking-tight">
              Speaking, mentoring and brand strategy.
            </h2>
            <p className="font-sans text-secondary-2 text-base sm:text-lg leading-relaxed max-w-xl">
              Invite Temitope to a stage, bring her into a boardroom, or start a
              conversation about how your brand shows up.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white font-sans text-sm px-6 py-3.5 rounded-tl-3xl transition-colors duration-200 hover:bg-secondary"
              >
                Start a conversation
                <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
