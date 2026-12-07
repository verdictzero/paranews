/**
 * Measure candidate rules against every headline in the archive before
 * writing them into classify.ts. The candidates file is a module exporting
 * `C`, a record of name -> RegExp:
 *
 *   export const C = { wendigoRace: /\bwendigo\b[^.]{0,60}\b(?:aintree|gold cup)\b/i };
 *
 *   node scripts/audit/measure.ts <candidates.mjs> [max=60] [name]
 *
 * For each candidate: how many distinct headlines it matches, how many of
 * those are visible now, and every visible one listed. Those are the
 * headlines the rule would change. Read all of them; one real story among
 * them means the rule is too broad.
 */
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { headlines, positional } from "./lib.ts";

const [file, max = "60", only] = positional();
if (!file) throw new Error("usage: node scripts/audit/measure.ts <candidates.mjs> [max] [name]");
const { C } = (await import(pathToFileURL(resolve(file)).href)) as { C: Record<string, RegExp> };
const all = headlines();
for (const [name, re] of Object.entries(C)) {
  if (only && name !== only) continue;
  const hits = [...all.keys()].filter((t) => re.test(t));
  const vis = hits.filter((t) => all.get(t)!.visible).sort();
  console.log(`\n### ${name}: ${hits.length} headlines, ${vis.length} visible`);
  for (const t of vis.slice(0, Number(max))) console.log(`     ${t.slice(0, 115)}   — ${[...all.get(t)!.publishers][0]}`);
  if (vis.length > Number(max)) console.log(`     … ${vis.length - Number(max)} more`);
}
