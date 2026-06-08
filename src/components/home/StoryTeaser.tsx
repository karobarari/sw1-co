import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function StoryTeaser() {
  return (
    <section className="bg-paper-deep py-24 md:py-32">
      <Container className="max-w-[760px] text-center">
        <Reveal>
          <p className="label text-muted">Our Philosophy</p>
          <p className="font-display mt-6 text-3xl leading-snug md:text-4xl">
            We believe a fragrance should be felt, not announced. Built around a
            single, confident idea — and nothing it doesn&rsquo;t need.
          </p>
          <Link
            href="/about"
            className="label mt-10 inline-block border-b border-ink pb-1 transition-opacity hover:opacity-60"
          >
            The SW1 &amp; Co Story
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
