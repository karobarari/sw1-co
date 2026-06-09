import Link from "next/link";
import { Product } from "@/lib/types";
import Bottle from "@/components/product/Bottle";

export default function ProductCard({ product }: { product: Product }) {
  const from = Math.min(...product.sizes.map((s) => s.price));
  return (
    <Link href={`/products/${product.handle}`} className="group block">
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-paper-deep rounded-lg  border-cream border-1 shadow-2xl transition-shadow hover:shadow-lg">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.06] sha">
          <Bottle tone={product.tone} number={product.number} size="sm" />
        </div>
        <span className="label absolute bottom-4 left-1/2 -translate-x-1/2 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          View
        </span>
      </div>
      <div className="mt-5 text-center">
        <p className="label text-muted">{product.family}</p>
        <h3 className="font-display mt-1 text-2xl">{product.name}</h3>
        <p className="mt-1 text-sm text-ink-soft">From £{from}</p>
      </div>
    </Link>
  );
}
