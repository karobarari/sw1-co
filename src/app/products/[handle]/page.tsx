import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Bottle from "@/components/product/Bottle";
import AddToCart from "@/components/product/AddToCart";
import { products, getProduct } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) return { title: "Not found — SW1 & Co" };
  return {
    title: `${product.name} — SW1 & Co`,
    description: product.tagline,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  return (
    <section className="py-12 md:py-16">
      <Container>
        <Link
          href="/shop"
          className="label text-muted transition-colors hover:text-ink"
        >
          ← Back to Shop
        </Link>

        <div className="mt-8 grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Visual */}
          <div className="flex aspect-[4/5] items-center justify-center bg-paper-deep">
            <Bottle tone={product.tone} number={product.number} size="lg" />
          </div>

          {/* Detail */}
          <div className="flex flex-col justify-center">
            <p className="label text-muted">{product.number}</p>
            <h1 className="font-display mt-2 text-5xl md:text-6xl">
              {product.name}
            </h1>
            <p className="font-display mt-4 text-xl text-ink-soft">
              {product.tagline}
            </p>

            <div className="mt-8">
              <AddToCart product={product} />
            </div>
          </div>
        </div>

        {/* Description + notes */}
        <div className="mt-20 grid gap-12 border-t border-line pt-16 md:grid-cols-2 md:gap-16">
          <div>
            <p className="label text-muted">The Scent</p>
            <p className="font-display mt-4 text-2xl leading-snug">
              {product.description}
            </p>
          </div>
          <div className="space-y-6">
            <p className="label text-muted">Notes</p>
            {(
              [
                ["Top", product.notes.top],
                ["Heart", product.notes.heart],
                ["Base", product.notes.base],
              ] as const
            ).map(([label, notes]) => (
              <div
                key={label}
                className="flex justify-between border-b border-line pb-4"
              >
                <span className="label">{label}</span>
                <span className="text-right text-ink-soft">
                  {notes.join(", ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
