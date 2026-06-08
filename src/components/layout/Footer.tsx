import Link from "next/link";
import Container from "@/components/ui/Container";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "All Fragrances", href: "/shop" },
      { label: "No.1 Noir", href: "/products/no-1-noir" },
      { label: "No.1 Blush", href: "/products/no-1-blush" },
      { label: "No.1 Sand", href: "/products/no-1-sand" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "About", href: "/about" },
      { label: "Journal", href: "/journal" },
      { label: "Sustainability", href: "/about" },
    ],
  },
  {
    title: "Care",
    links: [
      { label: "Delivery", href: "/about" },
      { label: "Returns", href: "/about" },
      { label: "Contact", href: "/about" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="font-display text-3xl leading-none">SW1</p>
            <p className="font-display text-xl leading-none">&amp; Co.</p>
            <p className="mt-5 max-w-[260px] text-sm text-ink-soft">
              Timeless fragrances, designed in London. Simplicity is iconic.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="label text-muted">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-ink-soft transition-colors hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted md:flex-row">
          <span>© {new Date().getFullYear()} SW1 &amp; Co. All rights reserved.</span>
          <span className="label">Vegan &amp; Cruelty Free</span>
        </div>
      </Container>
    </footer>
  );
}
