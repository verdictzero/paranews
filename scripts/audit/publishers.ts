/**
 * Outlets ranked by how much of their output the filters already hide, with
 * the headlines of theirs that still get through. An outlet that is 90%
 * hidden is usually a racing paper, a stock-signals site or a music blog,
 * and its last 10% is usually the same thing in other words.
 *
 *   node scripts/audit/publishers.ts [minItems=4] [minHiddenShare=0.6]
 */
import { isHiddenItem, loadArchive, positional } from "./lib.ts";

const [minN = "4", minShare = "0.6"] = positional();
const by = new Map<string, { hid: number; vis: Set<string> }>();
const seen = new Set<string>();
for (const it of loadArchive().items) {
  const k = `${it.title}|${it.publisher}`;
  if (seen.has(k)) continue;
  seen.add(k);
  const e = by.get(it.publisher) ?? { hid: 0, vis: new Set<string>() };
  by.set(it.publisher, e);
  if (isHiddenItem(it)) e.hid++;
  else e.vis.add(it.title);
}
for (const [p, e] of [...by].sort((a, b) => b[1].hid - a[1].hid)) {
  const n = e.hid + e.vis.size;
  if (n < Number(minN) || e.hid / n < Number(minShare) || !e.vis.size) continue;
  console.log(`\n${p}  hidden ${e.hid}/${n}`);
  for (const t of [...e.vis].slice(0, 10)) console.log(`     · ${t.slice(0, 110)}`);
}
