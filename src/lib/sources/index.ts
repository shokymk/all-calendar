import type { CalendarEvent, EventStore } from "@/lib/types";
import { moonSource } from "./moon";
import { astrologySource } from "./astrology";
import { economicSource } from "./economic";
import { politicalSource } from "./political";
import { geographicalSource } from "./geographical";
import { dedupeEvents, type FetchWindow } from "./common";
import { promises as fs } from "node:fs";
import path from "node:path";

export const adapters = [moonSource, astrologySource, economicSource, politicalSource, geographicalSource];

export async function fetchAll(window: FetchWindow): Promise<CalendarEvent[]> {
  const chunks = await Promise.all(adapters.map((a) => a.fetch(window).catch(() => [])));
  return dedupeEvents(chunks.flat());
}

const storePath = path.join(process.cwd(), "data", "cache", "events.json");

export async function readStore(): Promise<EventStore | null> {
  try {
    const raw = await fs.readFile(storePath, "utf8");
    return JSON.parse(raw) as EventStore;
  } catch {
    return null;
  }
}

export async function writeStore(store: EventStore) {
  await fs.mkdir(path.dirname(storePath), { recursive: true });
  await fs.writeFile(storePath, JSON.stringify(store, null, 2));
}

export async function updateStore(window: FetchWindow) {
  const existing = await readStore();
  const fetched = await fetchAll(window);
  const merged = dedupeEvents([...(existing?.events ?? []), ...fetched]);
  const store: EventStore = {
    generatedAt: new Date().toISOString(),
    rangeStart: existing ? [existing.rangeStart, window.start].sort()[0]! : window.start,
    rangeEnd: existing ? [existing.rangeEnd, window.end].sort().at(-1)! : window.end,
    events: merged,
  };
  await writeStore(store);
  return store;
}
