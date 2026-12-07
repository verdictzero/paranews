/**
 * Record what the classifier does to the whole archive, so a change can be
 * diffed against it: every headline's flags and beats, and every story the
 * site shows. Take one before editing rules and one after.
 *
 *   node scripts/audit/snapshot.ts <name>     writes .cache/audit/<name>.json
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { CACHE_DIR } from "../../pipeline/config.ts";
import { headlines, positional, visibleClusters } from "./lib.ts";

const name = positional()[0];
if (!name) throw new Error("usage: node scripts/audit/snapshot.ts <name>");
const h = Object.fromEntries([...headlines()].map(([t, e]) => [t, { visible: e.visible, flags: [...e.flags].sort(), topics: [...e.topics].sort() }]));
const stories = Object.fromEntries(visibleClusters().map((c) => [c.id, { size: c.items.length, topics: c.topics, flags: c.flags, title: c.title }]));
mkdirSync(`${CACHE_DIR}/audit`, { recursive: true });
writeFileSync(`${CACHE_DIR}/audit/${name}.json`, JSON.stringify({ at: new Date().toISOString(), headlines: h, stories }));
console.log(`${CACHE_DIR}/audit/${name}.json: ${Object.keys(h).length} headlines, ${Object.keys(stories).length} visible stories`);
