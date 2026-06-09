import Link from "next/link";
import Container from "@/components/ui/Container";
import ProductCard from "@/components/product/ProductCard";
import Reveal from "@/components/ui/Reveal";
import { products } from "@/data/products";

export default function FeaturedProducts() {
  return (
    <section className="p-16 md:py-28">
      <Container >
        <div className="mb-14 text-center">
          <p className="label text-muted">The Collection</p>
          <h2 className="font-display mt-3 text-4xl md:text-5xl">
            Three scents. One signature.
          </h2>
        </div>
        <div className="grid gap-10 md:grid-cols-3 rounded-lg">
          {products.map((p, i) => (
            <Reveal key={p.handle} delay={i * 120}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link
            href="/shop"
            className="label border-b border-ink pb-1 text-ink transition-opacity hover:opacity-60"
          >
            Shop All Fragrances
          </Link>
        </div>
      </Container>
    </section>
  );
}
