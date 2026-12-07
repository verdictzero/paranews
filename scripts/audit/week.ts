/**
 * Every story the site shows with coverage in the last N days, front page
 * first, then section by section, with its member count and beats. Read all
 * of it: this is the list the audit judges.
 *
 *   node scripts/audit/week.ts [days=2]           visible stories
 *   node scripts/audit/week.ts [days=2] --hidden  hidden stories, with the flag that hid them
 */
import { getSiteData } from "../../src/lib/site.ts";
import { TOPICS } from "../../pipeline/types.ts";
import { loadArchive, positional } from "./lib.ts";
import { isVisible } from "../../pipeline/visibility.ts";

const days = Number(positional()[0] ?? 2);
const cutoff = new Date(Date.now() - days * 86_400_000).toISOString();

if (process.argv.includes("--hidden")) {
  const hidden = loadArchive().clusters.filter((c) => c.latest_published >= cutoff && !isVisible(c));
  console.log(`HIDDEN in the last ${days} day(s): ${hidden.length}\n`);
  for (const c of hidden.sort((a, b) => b.items.length - a.items.length))
    console.log(`  ${String(c.items.length).padStart(3)} {${c.flags.join(",")}} [${c.topics.join(",")}] ${c.title.slice(0, 110)}`);
} else {
  const d = getSiteData();
  console.log("FRONT PAGE:");
  for (const c of d.top) console.log(`   [${c.topics.join(",")}] ${c.title.slice(0, 115)}`);
  const seen = new Set<string>();
  for (const beat of TOPICS) {
    const recent = d.byTopic[beat].filter((c) => c.latest_published >= cutoff);
    console.log(`\n===== ${beat.toUpperCase()} (${recent.length} in ${days} day(s) / ${d.byTopic[beat].length} visible) =====`);
    for (const c of recent) {
      console.log(`  ${String(c.items.length).padStart(3)} [${c.topics.join(",")}] ${c.title.slice(0, 110)}${seen.has(c.id) ? "  (also above)" : ""}`);
      seen.add(c.id);
    }
  }
}
