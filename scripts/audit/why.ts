/**
 * Why one headline is classified as it is: every beat rule that matched
 * (and whether its `unless` vetoed it), and every entertainment or offbeat
 * pattern it trips.
 *
 *   node scripts/audit/why.ts "<headline>" ["<headline>" ...]
 */
import { TOPIC_RULES, classifyTopics, explainFlags } from "../../pipeline/classify.ts";
import { computeFlags } from "../../pipeline/normalize.ts";
import { positional } from "./lib.ts";

for (const t of positional()) {
  console.log(`\n${t}\n  beats=[${classifyTopics(t)}] flags=[${computeFlags(t, "Audit")}]`);
  for (const r of TOPIC_RULES) {
    const m = t.match(r.re);
    if (m) console.log(`  ${r.topic}: matched "${m[0]}"${r.unless?.test(t) ? "  — vetoed by its unless" : ""}`);
  }
  for (const f of explainFlags(t)) console.log(`  ${f.flag}: /${f.rule.slice(0, 140)}${f.rule.length > 140 ? "…" : ""}/`);
}
