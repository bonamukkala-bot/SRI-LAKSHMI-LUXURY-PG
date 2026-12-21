import type { Pg } from "@/lib/types";
import { labels } from "@/data/pg";
import { PgSection } from "./PgSection";

export function RulesPolicies({ pg }: { pg: Pg }) {
  return (
    <PgSection id="rules" title={labels.policies}>
      <dl className="grid gap-x-8 md:grid-cols-2">
        {pg.rules.map(rule => (
          <div key={rule.title} className="border-t border-border py-4">
            <dt className="font-semibold text-accent">{rule.title}</dt>
            <dd className="mt-1 text-muted">{rule.description}</dd>
          </div>
        ))}
      </dl>
    </PgSection>
  );
}
