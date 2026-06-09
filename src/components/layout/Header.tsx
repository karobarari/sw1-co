"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Container from "@/components/ui/Container";
import { useCart } from "@/components/cart/CartProvider";

const leftLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Fragrances" },
];

const rightLinks = [{ href: "/journal", label: "Journal" }];

export default function Header() {
  const { count, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 transition-colors duration-300 ${
        scrolled ? "bg-paper/90 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <Container>
        <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center">
          {/* Left nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {leftLinks.map((l, i) => (
              <Link
                key={i}
                href={l.href}
                className="label text-ink transition-opacity hover:opacity-60"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link href="/" className="flex flex-col items-center leading-none">
            <span className="font-display text-4xl font-bold tracking-tight">
              SW1
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight">
              &amp; Co.
            </span>
          </Link>

          {/* Right nav */}
          <div className="flex items-center justify-end gap-8">
            {rightLinks.map((l, i) => (
              <Link
                key={i}
                href={l.href}
                className="label hidden text-ink transition-opacity hover:opacity-60 md:inline"
              >
                {l.label}
              </Link>
            ))}
            <button
              onClick={openCart}
              className="label text-ink transition-opacity hover:opacity-60"
            >
              Bag ({count})
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
