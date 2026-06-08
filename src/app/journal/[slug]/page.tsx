import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Newsletter from "@/components/ui/Newsletter";
import { journalPosts, getPost } from "@/data/journal";

export function generateStaticParams() {
  return journalPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not found — SW1 & Co" };
  return { title: `${post.title} — SW1 & Co`, description: post.excerpt };
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <article className="py-16 md:py-24">
        <Container className="max-w-[680px]">
          <Link
            href="/journal"
            className="label text-muted transition-colors hover:text-ink"
          >
            ← Journal
          </Link>
          <p className="label mt-10 text-muted">
            {post.category} — {post.date} — {post.readingTime}
          </p>
          <h1 className="font-display mt-4 text-5xl leading-tight md:text-6xl">
            {post.title}
          </h1>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink-soft">
            {post.body.map((para, i) => (
              <p key={i} className={i === 0 ? "first-letter:font-display" : ""}>
                {para}
              </p>
            ))}
          </div>
        </Container>
      </article>
      <Newsletter />
    </>
  );
}
