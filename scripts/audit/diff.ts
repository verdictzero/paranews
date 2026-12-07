/**
 * What a change did, between two snapshots: headlines newly hidden and newly
 * shown, visible headlines whose beats changed, and visible stories removed,
 * added or retitled. Ends with one SUMMARY line the audit's routing reads.
 *
 *   node scripts/audit/diff.ts <before> <after>
 */
import { readFileSync } from "node:fs";
import { CACHE_DIR } from "../../pipeline/config.ts";
import { positional } from "./lib.ts";

type Snap = {
  headlines: Record<string, { visible: boolean; flags: string[]; topics: string[] }>;
  stories: Record<string, { size: number; topics: string[]; flags: string[]; title: string }>;
};
const [a, b] = positional();
if (!a || !b) throw new Error("usage: node scripts/audit/diff.ts <before> <after>");
const load = (n: string): Snap => JSON.parse(readFileSync(`${CACHE_DIR}/audit/${n}.json`, "utf8"));
const A = load(a), B = load(b);

const hidden: string[] = [], shown: string[] = [], moved: string[] = [];
for (const [t, x] of Object.entries(B.headlines)) {
  const y = A.headlines[t];
  if (!y) continue; // ingested between the snapshots
  if (y.visible && !x.visible) hidden.push(`  {${x.flags.join(",")}} ${t}`);
  else if (!y.visible && x.visible) shown.push(`  [${x.topics.join(",")}] ${t}`);
  else if (x.visible && y.topics.join() !== x.topics.join()) moved.push(`  [${y.topics.join(",") || "-"}] -> [${x.topics.join(",") || "-"}] ${t}`);
}
const removed: string[] = [], added: string[] = [], retitled: string[] = [];
for (const [id, s] of Object.entries(A.stories)) if (!B.stories[id]) removed.push(`  ${s.size} [${s.topics}] ${s.title}`);
for (const [id, s] of Object.entries(B.stories)) {
  const o = A.stories[id];
  if (!o) added.push(`  ${s.size} [${s.topics}] ${s.title}`);
  else if (o.title !== s.title) retitled.push(`  ${o.title.slice(0, 70)}  =>  ${s.title.slice(0, 70)}`);
}
const section = (name: string, rows: string[]) => {
  console.log(`\n${name} (${rows.length}):`);
  for (const r of rows.sort()) console.log(r.slice(0, 170));
};
section("NEWLY HIDDEN", hidden);
section("NEWLY SHOWN", shown);
section("BEATS CHANGED (visible headlines)", moved);
section("VISIBLE STORIES REMOVED", removed);
section("VISIBLE STORIES ADDED", added);
section("STORY HEADLINES CHANGED", retitled);
console.log(`\nSUMMARY newly_hidden=${hidden.length} newly_shown=${shown.length} beats_changed=${moved.length} stories_removed=${removed.length} stories_added=${added.length} headlines_changed=${retitled.length}`);
