import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Hero } from "@/components/section/hero";
import { TrustedBy } from "@/components/section/trusted-by";
import { Framework } from "@/components/section/framework";
import { Impact } from "@/components/section/impact";
import { FeaturedWork } from "@/components/section/featured-work";
import { BookPitch } from "@/components/section/book-pitch";
import { FromTheStage } from "@/components/section/from-the-stage";
import { TestimonialWall } from "@/components/section/testimonial-wall";
import { ChoosePath } from "@/components/section/choose-path";
import { Newsletter } from "@/components/section/newsletter";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="font-sans bg-white">
        <Hero />
        <TrustedBy />
        <Framework />
        <Impact />
        <FeaturedWork />
        <BookPitch />
        <FromTheStage />
        <TestimonialWall />
        <ChoosePath />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
