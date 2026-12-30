import Link from "next/link";
import { buttonVariants, Divider } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[74rem] px-5 pt-14 pb-24 md:px-8">
      <section
        aria-labelledby="not-found-title"
        className="max-w-2xl rounded-lg border border-border-subtle bg-surface px-6 py-10 md:px-10 md:py-12 editorial-shadow-sm"
      >
        <p className="m-0 mb-2 font-mono text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase tabular-nums">
          Error 404 · Page Not Found
        </p>
        <h1
          id="not-found-title"
          className="m-0 mb-3 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
        >
          This page does not exist.
        </h1>
        <p className="m-0 max-w-[54ch] text-base leading-relaxed text-ink-muted">
          The address you entered is not part of this site. Return to Home for
          the profile overview, or open the Knowledge Base to search reference
          notes directly.
        </p>

        <Divider className="my-7" />

        <div className="flex flex-wrap gap-3">
          <Link href="/" className={buttonVariants({ variant: "primary" })}>
            Back to Home
          </Link>
          <Link
            href="/knowledge"
            className={buttonVariants({ variant: "secondary" })}
          >
            Open Knowledge Base
          </Link>
          <Link
            href="/skills"
            className={buttonVariants({ variant: "outline" })}
          >
            Browse Skills Portfolio
          </Link>
        </div>
      </section>
    </div>
  );
}
