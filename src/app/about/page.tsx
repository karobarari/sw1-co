import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Newsletter from "@/components/ui/Newsletter";

export const metadata: Metadata = {
  title: "About — SW1 & Co",
  description:
    "Timeless fragrances, designed in London. The story behind SW1 & Co.",
};

export default function AboutPage() {
  return (
    <>
      <section className="py-20 md:py-28">
        <Container className="max-w-[760px]">
          <p className="label text-center text-muted">Our Story</p>
          <h1 className="font-display mt-4 text-center text-5xl leading-tight md:text-6xl">
            Designed in London.
            <br />
            Built to last.
          </h1>

          <div className="mt-16 space-y-7 text-lg leading-relaxed text-ink-soft">
            <Reveal>
              <p>
                SW1 &amp; Co began with a quiet frustration: too many fragrances
                trying to do too much. We wanted to make the opposite — scents
                built around a single, confident idea, with nothing they
                don&rsquo;t need.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p>
                Every fragrance is blended and bottled in the UK, in small
                batches, using quality ingredients and no shortcuts. We are
                proudly vegan and cruelty-free — ethical by choice, not by
                trend.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <p>
                The result is a small collection we stand behind completely.
                Timeless, understated, and made to be discovered rather than
                announced. Because simplicity, done properly, is iconic.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-line">
        <Container>
          <div className="grid grid-cols-2 gap-8 py-16 text-center md:grid-cols-4">
            {[
              ["Small Batch", "Made in considered quantities."],
              ["UK Made", "Blended & bottled in London."],
              ["Vegan", "Cruelty-free, always."],
              ["Free Delivery", "On every single order."],
            ].map(([t, d]) => (
              <div key={t}>
                <p className="font-display text-2xl">{t}</p>
                <p className="mt-2 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
