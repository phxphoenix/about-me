import { knowledgeTopics } from "@/data/knowledge";
import { KnowledgeExplorer } from "@/features/knowledge/components/knowledge-explorer";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Knowledge Base",
  description:
    "Empty-ready, copy-friendly reference engine for Python, Terminal, SQL, and IT Security with instant live filtering.",
  path: "/knowledge",
});

export default function KnowledgeBasePage() {
  return (
    <div className="mx-auto w-full max-w-[74rem] px-5 pt-10 pb-20 md:px-8">
      <section className="max-w-[52rem] pb-7" aria-labelledby="kb-page-title">
        <p className="m-0 mb-2 font-sans text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
          Empty-Ready Reference Engine
        </p>
        <h1
          id="kb-page-title"
          className="m-0 mb-2.5 font-display text-[clamp(2rem,3.8vw,3rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink"
        >
          Knowledge Base
        </h1>
        <p className="m-0 max-w-[58ch] text-[1.0625rem] text-ink-muted">
          A compact, copy-ready notebook seeded with two sample entries per
          topic so tabs, live filtering, and syntax highlighting are ready from
          day one.
        </p>
      </section>

      <KnowledgeExplorer topics={knowledgeTopics} />
    </div>
  );
}
