import Hero from "@/components/home/Hero";
import ValueProps from "@/components/home/ValueProps";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import StoryTeaser from "@/components/home/StoryTeaser";
import JournalTeaser from "@/components/home/JournalTeaser";
import Newsletter from "@/components/ui/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <ValueProps />
      <FeaturedProducts />
      <StoryTeaser />
      <JournalTeaser />
      <Newsletter />
    </>
  );
}
