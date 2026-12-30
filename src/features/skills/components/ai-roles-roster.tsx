import type { SkillsAiRole } from "@/data/skills";
import { Badge } from "@/components/ui";

export interface AiRolesRosterProps {
  roles: readonly SkillsAiRole[];
  optionalRolesNote: string;
}

export function AiRolesRoster({
  roles,
  optionalRolesNote,
}: AiRolesRosterProps) {
  return (
    <section
      aria-labelledby="agents-heading"
      className="mt-15 border-t border-border-subtle pt-9"
    >
      <p className="m-0 mb-1.5 font-mono text-xs font-semibold tracking-[0.08em] text-accent-vein uppercase">
        Team Structure
      </p>
      <h2
        id="agents-heading"
        className="m-0 mb-1.5 font-display text-[clamp(1.5rem,2.5vw,2.0625rem)] leading-[1.18] font-medium tracking-[-0.02em] text-ink"
      >
        7 AI Roles ({optionalRolesNote})
      </h2>
      <p className="m-0 mb-6 max-w-[62ch] text-ink-muted">
        Each delivery step runs in a focused specialist role with separate
        context — so the reviewer never grades its own draft.
      </p>

      <div className="grid grid-cols-1 border-t border-border-subtle md:grid-cols-2 md:gap-x-10">
        {roles.map((role) => (
          <div
            key={role.id}
            className="flex flex-col gap-1 border-b border-border-subtle py-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[0.96875rem] font-semibold text-ink">
                {role.title}
              </span>
              <span className="font-mono text-[0.8125rem] font-semibold text-primary">
                {role.agentName}
              </span>
              {role.optional ? (
                <Badge variant="accent" className="uppercase">
                  Optional
                </Badge>
              ) : null}
            </div>
            <p className="m-0 text-[0.9375rem] text-ink-muted">
              {role.responsibility}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
