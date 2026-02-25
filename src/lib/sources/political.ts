import type { CalendarEvent } from "@/lib/types";
import type { FetchWindow, SourceAdapter } from "./common";

const URL = "https://en.wikipedia.org/wiki/Portal:Current_events";

export const politicalSource: SourceAdapter = {
  key: "political-wikipedia-current-events",
  async fetch(window: FetchWindow): Promise<CalendarEvent[]> {
    const res = await fetch(URL, {
      headers: {
        "User-Agent": "all-calendar/1.0 https://github.com/shokymk/all-calendar",
      },
    });
    if (!res.ok) return [];

    const html = await res.text();
    const items = [...html.matchAll(/<li>(.*?)<\/li>/g)]
      .map((m) => m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim())
      .filter((t) => /(government|election|president|parliament|minister|war|ceasefire|congress|diplomatic)/i.test(t))
      .slice(0, 40);

    const date = window.end;

    return items.map((text, i) => ({
      id: `political-${date}-${i}`,
      title: "Current political event",
      description: text,
      date,
      category: "political" as const,
      tags: ["politics", "current-events", "wikipedia"],
      confidence: "medium" as const,
      source: {
        name: "Wikipedia Current events portal",
        url: URL,
        retrievedAt: new Date().toISOString(),
        qualityNote: "Community-curated and rapidly updated; verify important claims via primary sources.",
      },
      dedupeKey: `political-${text.slice(0, 100)}`,
    }));
  },
};
