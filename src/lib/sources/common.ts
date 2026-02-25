import type { CalendarEvent } from "@/lib/types";

export interface FetchWindow {
  start: string;
  end: string;
}

export interface SourceAdapter {
  key: string;
  fetch(window: FetchWindow): Promise<CalendarEvent[]>;
}

export const dedupeEvents = (events: CalendarEvent[]) => {
  const map = new Map<string, CalendarEvent>();
  for (const e of events) {
    const existing = map.get(e.dedupeKey);
    if (!existing) {
      map.set(e.dedupeKey, e);
      continue;
    }
    const rank = { high: 3, medium: 2, low: 1 } as const;
    if (rank[e.confidence] >= rank[existing.confidence]) map.set(e.dedupeKey, e);
  }
  return [...map.values()].sort((a, b) => a.date.localeCompare(b.date));
};
