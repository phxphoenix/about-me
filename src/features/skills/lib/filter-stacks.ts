import type { ProductionStack, StackFilterCategory } from "@/contracts/skills";

export function filterStacks(
  stacks: readonly ProductionStack[],
  category: StackFilterCategory,
  query: string
): ProductionStack[] {
  const normalizedQuery = query.trim().toLowerCase();

  return stacks.filter((stack) => {
    if (category !== "All" && stack.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      stack.id,
      stack.name,
      stack.category,
      stack.shortSummary,
      ...stack.capabilities,
      ...stack.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
