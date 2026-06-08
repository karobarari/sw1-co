import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { journalPosts } from "@/data/journal";

export default function JournalTeaser() {
  const posts = journalPosts.slice(0, 3);
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="label text-muted">Journal</p>
            <h2 className="font-display mt-3 text-4xl md:text-5xl">
              From the studio.
            </h2>
          </div>
          <Link
            href="/journal"
            className="label hidden border-b border-ink pb-1 transition-opacity hover:opacity-60 md:inline"
          >
            All Entries
          </Link>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 120}>
              <Link href={`/journal/${post.slug}`} className="group block">
                <div className="flex aspect-[3/2] items-center justify-center bg-paper-deep">
                  <span className="font-display text-5xl text-line transition-colors duration-500 group-hover:text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="label mt-5 text-muted">
                  {post.category} — {post.readingTime}
                </p>
                <h3 className="font-display mt-2 text-2xl transition-opacity group-hover:opacity-70">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-ink-soft">{post.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
