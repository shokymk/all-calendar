import type { CalendarEvent } from "@/lib/types";
import type { FetchWindow, SourceAdapter } from "./common";

export const geographicalSource: SourceAdapter = {
  key: "geographical-usgs-earthquakes",
  async fetch(window: FetchWindow): Promise<CalendarEvent[]> {
    const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=${window.start}&endtime=${window.end}&minmagnitude=5.5&orderby=time-asc`;
    const res = await fetch(url, {
      headers: {
        "User-Agent": "all-calendar/1.0 https://github.com/shokymk/all-calendar",
      },
    });
    if (!res.ok) return [];

    const payload = (await res.json()) as {
      features?: Array<{
        id: string;
        properties?: { place?: string; time?: number; mag?: number; url?: string; title?: string };
        geometry?: { coordinates?: [number, number, number] };
      }>;
    };

    return (payload.features ?? []).slice(0, 500).map((f) => {
      const time = f.properties?.time ? new Date(f.properties.time).toISOString().slice(0, 10) : window.start;
      return {
        id: `geo-${f.id}`,
        title: f.properties?.title ?? "Significant earthquake",
        description: `USGS reported earthquake${f.properties?.mag ? ` (M${f.properties.mag})` : ""}${f.properties?.place ? ` near ${f.properties.place}` : ""}.`,
        date: time,
        category: "geographical" as const,
        tags: ["earthquake", "natural-events", "usgs"],
        confidence: "high" as const,
        source: {
          name: "USGS Earthquake Hazards Program",
          url: f.properties?.url ?? url,
          retrievedAt: new Date().toISOString(),
        },
        location: f.properties?.place,
        metadata: {
          magnitude: f.properties?.mag,
          coordinates: f.geometry?.coordinates ?? null,
        },
        dedupeKey: `geographical-${f.id}`,
      };
    });
  },
};
