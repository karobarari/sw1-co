"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function submit() {
    if (!email.includes("@")) return;
    // Demo only — this is where we'd call Klaviyo / Mailchimp later.
    setDone(true);
    setEmail("");
  }

  return (
    <section className="border-t border-line bg-paper-deep py-20 md:py-28">
      <Container className="max-w-[640px] text-center">
        <p className="label text-muted">The List</p>
        <h2 className="font-display mt-4 text-3xl md:text-4xl">
          Be first to know.
        </h2>
        <p className="mt-3 text-ink-soft">
          Early access to new fragrances, private launches and the occasional
          letter from the studio.
        </p>

        {done ? (
          <p className="font-display mt-8 text-xl text-ink">
            Thank you — you&rsquo;re on the list.
          </p>
        ) : (
          <div className="mx-auto mt-8 flex max-w-[440px] items-center border-b border-ink">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="Your email address"
              className="w-full bg-transparent py-3 text-ink placeholder:text-muted focus:outline-none"
            />
            <button
              onClick={submit}
              className="label shrink-0 py-3 text-ink transition-opacity hover:opacity-60"
            >
              Sign Up
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
