import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/ui/Reveal";
import Newsletter from "@/components/ui/Newsletter";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop — SW1 & Co",
  description: "The full SW1 & Co fragrance collection.",
};

export default function ShopPage() {
  return (
    <>
      <section className="py-16 md:py-24">
        <Container>
          <div className="mb-14 text-center">
            <p className="label text-muted">The Collection</p>
            <h1 className="font-display mt-3 text-5xl md:text-6xl">
              Fragrances
            </h1>
            <p className="mx-auto mt-4 max-w-[440px] text-ink-soft">
              Three signatures, each built around a single idea. Blended and
              bottled in London.
            </p>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.handle} delay={i * 120}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <Newsletter />
    </>
  );
}
