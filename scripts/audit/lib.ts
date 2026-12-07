/**
 * Shared loading for the headline-audit scripts. Everything is recomputed
 * from the archive with the classifier as it stands in the working tree, so
 * a rule edited a moment ago is what these scripts measure.
 */
import { ShardStore } from "../../pipeline/store.ts";
import { buildClusters } from "../../pipeline/cluster.ts";
import { HIDDEN_FLAGS, isVisible, refreshItems } from "../../pipeline/visibility.ts";
import { WINDOW_DAYS } from "../../pipeline/config.ts";
import type { Cluster, Item } from "../../pipeline/types.ts";

export const HIDDEN = HIDDEN_FLAGS;

export function isHiddenItem(i: Item): boolean {
  return i.flags.some((f) => HIDDEN.has(f));
}

let cached: { items: Item[]; byId: Map<string, Item>; clusters: Cluster[]; now: Date } | undefined;

/** Every stored item, refreshed, and every cluster built from them. */
export function loadArchive() {
  if (cached) return cached;
  const now = new Date();
  const store = new ShardStore();
  for (const d of store.availableDates()) store.load(d);
  const items = refreshItems(store.all());
  const byId = new Map(items.map((i) => [i.id, i]));
  const clusters = buildClusters(items, { now });
  cached = { items, byId, clusters, now };
  return cached;
}

/** Clusters the site shows now: visible and with coverage inside the window. */
export function visibleClusters(): Cluster[] {
  const { clusters, now } = loadArchive();
  const cutoff = new Date(now.getTime() - WINDOW_DAYS * 86_400_000).toISOString();
  return clusters.filter((c) => c.latest_published >= cutoff && isVisible(c));
}

export function membersOf(c: Cluster): Item[] {
  const { byId } = loadArchive();
  return c.items.map((id) => byId.get(id)!).filter(Boolean);
}

/**
 * One entry per distinct headline. A headline is visible when any copy of it
 * is unflagged, since one outlet's copy is enough to put it on the site.
 */
export function headlines(): Map<string, { visible: boolean; flags: Set<string>; topics: Set<string>; publishers: Set<string> }> {
  const out = new Map<string, { visible: boolean; flags: Set<string>; topics: Set<string>; publishers: Set<string> }>();
  for (const it of loadArchive().items) {
    const t = it.title.replace(/\s+/g, " ").trim();
    let e = out.get(t);
    if (!e) out.set(t, (e = { visible: false, flags: new Set(), topics: new Set(), publishers: new Set() }));
    e.visible ||= !isHiddenItem(it);
    for (const f of it.flags) e.flags.add(f);
    for (const tp of it.topics) e.topics.add(tp);
    e.publishers.add(it.publisher);
  }
  return out;
}

export function arg(name: string, fallback?: string): string | undefined {
  const a = process.argv.slice(2);
  const i = a.indexOf(name);
  return i >= 0 ? a[i + 1] : fallback;
}

export function positional(): string[] {
  const a = process.argv.slice(2);
  return a.filter((x, i) => !x.startsWith("--") && !(i > 0 && a[i - 1].startsWith("--")));
}
