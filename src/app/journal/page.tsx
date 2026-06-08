import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { journalPosts } from "@/data/journal";

export const metadata: Metadata = {
  title: "Journal — SW1 & Co",
  description: "Notes from the studio. Craft, philosophy and guides.",
};

export default function JournalPage() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="mb-16 text-center">
          <p className="label text-muted">Journal</p>
          <h1 className="font-display mt-3 text-5xl md:text-6xl">
            From the studio.
          </h1>
        </div>

        <div className="mx-auto max-w-[820px]">
          {journalPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 100}>
              <Link
                href={`/journal/${post.slug}`}
                className="group grid gap-6 border-b border-line py-10 md:grid-cols-[160px_1fr]"
              >
                <div className="flex aspect-square items-center justify-center bg-paper-deep md:aspect-auto">
                  <span className="font-display text-4xl text-line transition-colors group-hover:text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <p className="label text-muted">
                    {post.category} — {post.date} — {post.readingTime}
                  </p>
                  <h2 className="font-display mt-3 text-3xl transition-opacity group-hover:opacity-70">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-ink-soft">{post.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
