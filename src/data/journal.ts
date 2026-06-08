import { JournalPost } from "@/lib/types";

export const journalPosts: JournalPost[] = [
  {
    slug: "the-art-of-restraint",
    title: "The Art of Restraint",
    excerpt:
      "Why the best fragrances say less. A note on simplicity, and how we build a scent around a single idea.",
    date: "May 2026",
    readingTime: "4 min read",
    category: "Craft",
    body: [
      "There is a temptation, when building a fragrance, to add. Another note, another layer, another flourish to prove the work that went in. We have learned to resist it.",
      "Restraint is harder than abundance. A scent built around a single, confident idea has nowhere to hide — every note has to earn its place. That is the discipline behind every SW1 & Co blend.",
      "Simplicity is not the absence of complexity. It is complexity, resolved.",
    ],
  },
  {
    slug: "blended-in-london",
    title: "Blended in London",
    excerpt:
      "From a small studio in the city to the bottle on your shelf — a look at how and where we make our fragrances.",
    date: "April 2026",
    readingTime: "5 min read",
    category: "Behind the Brand",
    body: [
      "Everything we make is blended and bottled in the UK, in small batches, by people who care more about the result than the schedule.",
      "Made in London is not a marketing line for us. It is a commitment to quality control, to short supply chains, and to knowing exactly what goes into every bottle.",
      "We would rather make less, and make it properly.",
    ],
  },
  {
    slug: "how-to-wear-fragrance",
    title: "How to Wear Fragrance",
    excerpt:
      "A short, unfussy guide to applying, layering and making a scent last — without overthinking any of it.",
    date: "March 2026",
    readingTime: "3 min read",
    category: "Guide",
    body: [
      "Apply to warm points — wrists, the base of the throat, behind the ears. Heat lifts the scent and helps it unfold through the day.",
      "Do not rub. It sounds small, but crushing the fragrance against itself can flatten the top notes you paid for.",
      "And wear less than you think. Fragrance should be discovered, not announced.",
    ],
  },
];

export function getPost(slug: string): JournalPost | undefined {
  return journalPosts.find((p) => p.slug === slug);
}
