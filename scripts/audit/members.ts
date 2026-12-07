/**
 * A story's members, each with its own beats and flags and outlet: why a
 * story is where it is, why it was not hidden, and who supplied its headline.
 *
 *   node scripts/audit/members.ts "<headline prefix>" ["<another>" ...]
 */
import { loadArchive, membersOf, positional } from "./lib.ts";

const { clusters } = loadArchive();
for (const p of positional()) {
  const matches = clusters.filter((c) => membersOf(c).some((m) => m.title.toLowerCase().startsWith(p.toLowerCase())));
  if (!matches.length) console.log(`\n?? no story has a member starting "${p}"`);
  for (const c of matches.slice(0, 3)) {
    console.log(`\n# ${c.title.slice(0, 100)}\n  beats=[${c.topics}] flags=[${c.flags}] members=${c.items.length} latest=${c.latest_published.slice(0, 10)}`);
    for (const m of membersOf(c)) console.log(`   [${m.topics.join(",") || "-"}] {${m.flags.join(",")}} ${m.title.slice(0, 95)} — ${m.publisher}`);
  }
}
