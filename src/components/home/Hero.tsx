import Link from "next/link";
import Container from "@/components/ui/Container";
import Bottle from "@/components/product/Bottle";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-12 pt-10 md:pb-20 md:pt-16">
      {/* Soft light wash, like the mockup's shadow play */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-[120%] w-[55%]"
        style={{
          background:
            "radial-gradient(120% 80% at 70% 10%, rgba(255,255,255,0.55), transparent 60%)",
        }}
        aria-hidden
      />
      <Container className="relative">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Copy */}
          <div className="reveal" style={{ animationDelay: "0.05s" }}>
            <h1 className="font-display text-6xl leading-[0.95] md:text-7xl lg:text-8xl">
              Simplicity
              <br />
              is Iconic.
            </h1>
            <div className="my-7 h-px w-16 bg-ink" />
            <p className="font-display text-xl text-ink-soft">
              Timeless fragrances.
              <br />
              Designed in London.
            </p>
            <Link
              href="/shop"
              className="label mt-9 inline-block bg-ink px-9 py-4 text-paper transition-opacity hover:opacity-85"
            >
              Discover the Collection
            </Link>
          </div>

          {/* Bottles on a plinth */}
          <div
            className="reveal relative flex items-end justify-center gap-3 md:gap-5"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="translate-y-2">
              <Bottle tone="noir" size="lg" />
            </div>
            <div className="-translate-y-3">
              <Bottle tone="blush" size="lg" />
            </div>
            <div className="translate-y-2">
              <Bottle tone="sand" size="lg" />
            </div>
            {/* Plinth */}
            <div
              className="absolute -bottom-6 left-1/2 h-6 w-[110%] -translate-x-1/2 rounded-[50%]"
              style={{
                background:
                  "radial-gradient(50% 100% at 50% 0%, rgba(0,0,0,0.10), transparent 70%)",
              }}
              aria-hidden
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
