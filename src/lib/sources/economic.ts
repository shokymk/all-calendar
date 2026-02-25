import { parse, isValid } from "date-fns";
import { toUtcDateIso } from "@/lib/date";
import type { CalendarEvent } from "@/lib/types";
import type { FetchWindow, SourceAdapter } from "./common";

const FED_URL = "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm";

export const economicSource: SourceAdapter = {
  key: "economic-fed-fomc",
  async fetch(window: FetchWindow): Promise<CalendarEvent[]> {
    const res = await fetch(FED_URL, {
      headers: {
        "User-Agent": "all-calendar/1.0 https://github.com/shokymk/all-calendar",
      },
    });
    if (!res.ok) return [];

    const html = await res.text();
    const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

    const patterns = [
      /([A-Z][a-z]+\s\d{1,2},\s\d{4})/g,
      /([A-Z][a-z]+\s\d{1,2}\s\-\s\d{1,2},\s\d{4})/g,
    ];

    const found = new Set<string>();
    for (const p of patterns) {
      const ms = text.matchAll(p);
      for (const m of ms) found.add(m[1]);
    }

    const events: CalendarEvent[] = [];
    for (const raw of found) {
      const startRaw = raw.includes("-") ? `${raw.split("-")[0]?.trim()}, ${raw.split(",")[1]?.trim()}` : raw;
      const parsed = parse(startRaw, "MMMM d, yyyy", new Date());
      if (!isValid(parsed)) continue;
      const date = toUtcDateIso(parsed);
      if (date < window.start || date > window.end) continue;

      events.push({
        id: `fomc-${date}`,
        title: "FOMC meeting window",
        description: `Federal Reserve meeting date extracted from public calendar (${raw}).`,
        date,
        category: "economic",
        tags: ["central-bank", "fomc", "rates"],
        confidence: "high",
        source: {
          name: "Federal Reserve FOMC calendars",
          url: FED_URL,
          retrievedAt: new Date().toISOString(),
        },
        dedupeKey: `economic-fomc-${date}`,
      });
    }

    return events;
  },
};
