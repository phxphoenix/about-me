"use client";

import { Fragment, useMemo, useRef, useState } from "react";
import type { KnowledgeTopic, KnowledgeTopicId } from "@/contracts/knowledge";
import {
  Button,
  Divider,
  EmptyState,
  SearchInput,
  Tabs,
  type TabOption,
} from "@/components/ui";
import { filterKnowledgeEntries } from "../lib/filter-entries";
import { KnowledgeEntryCard } from "./knowledge-entry-card";

export interface KnowledgeExplorerProps {
  topics: readonly KnowledgeTopic[];
}

export function KnowledgeExplorer({ topics }: KnowledgeExplorerProps) {
  const initialTopic = topics[0];
  const [activeTopicId, setActiveTopicId] = useState<KnowledgeTopicId>(
    initialTopic?.id ?? "python"
  );
  const [activeSubTopicId, setActiveSubTopicId] = useState<string>(
    initialTopic?.subTopics[0]?.id ?? ""
  );
  const [query, setQuery] = useState("");
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  const activeTopic = useMemo(
    () => topics.find((topic) => topic.id === activeTopicId) ?? topics[0],
    [topics, activeTopicId]
  );

  const resolvedSubTopicId = useMemo(() => {
    if (!activeTopic) return "";
    const exists = activeTopic.subTopics.some((sub) => sub.id === activeSubTopicId);
    return exists ? activeSubTopicId : (activeTopic.subTopics[0]?.id ?? "");
  }, [activeTopic, activeSubTopicId]);

  const topicTabOptions = useMemo<TabOption<KnowledgeTopicId>[]>(
    () =>
      topics.map((topic) => ({
        id: topic.id,
        label: topic.label,
      })),
    [topics]
  );

  const subTopicTabOptions = useMemo<TabOption<string>[]>(
    () =>
      (activeTopic?.subTopics ?? []).map((subTopic) => ({
        id: subTopic.id,
        label: subTopic.label,
      })),
    [activeTopic]
  );

  const subTopicEntries = useMemo(() => {
    if (!activeTopic) return [];
    return activeTopic.entries.filter(
      (entry) => entry.subTopicId === resolvedSubTopicId
    );
  }, [activeTopic, resolvedSubTopicId]);

  const filteredEntries = useMemo(
    () => filterKnowledgeEntries(subTopicEntries, query),
    [subTopicEntries, query]
  );

  function handleSelectTopic(nextTopicId: KnowledgeTopicId) {
    setActiveTopicId(nextTopicId);
    const nextTopic = topics.find((topic) => topic.id === nextTopicId);
    setActiveSubTopicId(nextTopic?.subTopics[0]?.id ?? "");
  }

  function handleClearSearch() {
    setQuery("");
    searchContainerRef.current?.querySelector<HTMLInputElement>("input")?.focus();
  }

  if (!activeTopic) {
    return (
      <EmptyState
        title="No topics configured"
        description="Add a topic module under src/data/knowledge/ to publish notes here."
      />
    );
  }

  const trimmedQuery = query.trim();
  const statusText =
    subTopicEntries.length === 0
      ? `0 notes published in ${activeTopic.label} for this sub-topic yet`
      : trimmedQuery
        ? `Showing ${filteredEntries.length} of ${subTopicEntries.length} matching ${filteredEntries.length === 1 ? "note" : "notes"} in ${activeTopic.label}`
        : `Showing ${filteredEntries.length} of ${activeTopic.entries.length} ${activeTopic.entries.length === 1 ? "note" : "notes"} in ${activeTopic.label}`;

  return (
    <div className="w-full max-w-4xl">
      {/* Level 1: Top-Level Topic Tabs */}
      <div className="border-t border-border-subtle pt-3 pb-4">
        <Tabs
          items={topicTabOptions}
          activeId={activeTopic.id}
          onSelect={handleSelectTopic}
          ariaLabel="Knowledge Base topics"
          variant="pill"
          idPrefix="kb-topic"
        />
      </div>

      {/* Level 2: Sub-Topic Tabs */}
      <div className="mb-5">
        <Tabs
          items={subTopicTabOptions}
          activeId={resolvedSubTopicId}
          onSelect={setActiveSubTopicId}
          ariaLabel="Sub-topics"
          variant="underline"
          idPrefix="kb-subtopic"
        />
      </div>

      {/* Live Search Information Input — Directly Below Sub-Topic Tabs */}
      <div ref={searchContainerRef} className="mb-6">
        <label
          htmlFor="kb-search-information"
          className="mb-1.5 block text-sm font-semibold text-ink"
        >
          Search Information
        </label>
        <SearchInput
          id="kb-search-information"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Information (e.g. list1, grep, GROUP BY, curl)"
          aria-describedby="kb-search-status"
        />
        <p
          id="kb-search-status"
          role="status"
          aria-live="polite"
          className="mt-2 mb-0 text-[0.8125rem] text-ink-muted tabular-nums"
        >
          {statusText}
        </p>
      </div>

      {/* Active Sub-Topic Panel */}
      <div
        role="tabpanel"
        id={`kb-panel-${activeTopic.id}-${resolvedSubTopicId}`}
        aria-labelledby={`kb-subtopic-${resolvedSubTopicId}`}
      >
        {subTopicEntries.length === 0 ? (
          <EmptyState
            title="Ready for future notes"
            description="This section is ready for future notes. Add an entry object in the topic data file to publish it here automatically."
          />
        ) : filteredEntries.length === 0 ? (
          <EmptyState
            title="No reference notes matched your search"
            description="Try another keyword in this sub-topic or clear your search query to bring back every entry."
            action={
              <Button variant="primary" onClick={handleClearSearch}>
                Clear search
              </Button>
            }
          />
        ) : (
          <div>
            <Divider />
            {filteredEntries.map((entry) => (
              <Fragment key={entry.id}>
                <KnowledgeEntryCard entry={entry} />
                <Divider />
              </Fragment>
            ))}
          </div>
        )}
      </div>

      <aside
        aria-label="Content authoring note"
        className="mt-10 rounded-sm border border-border-subtle bg-surface px-5 py-4 text-sm text-ink-muted"
      >
        <strong className="font-semibold text-ink">Easy to grow:</strong> Every
        topic lives in its own typed file under{" "}
        <code className="font-mono text-[0.8125rem] text-primary">
          src/data/knowledge/&lt;topic&gt;.ts
        </code>{" "}
        (Python, Terminal, SQL, IT Security). Adding new sub-topics or entries
        requires zero edits to UI components.
      </aside>
    </div>
  );
}
