import { enumerateUtcDays } from "@/lib/date";
import type { CalendarEvent } from "@/lib/types";
import type { FetchWindow, SourceAdapter } from "./common";
import { AstroTime, EclipticGeoMoon, SunPosition } from "astronomy-engine";

const phaseLabel = (illum: number) => {
  if (illum < 0.03) return "New Moon";
  if (illum < 0.22) return "Waxing Crescent";
  if (illum < 0.28) return "First Quarter";
  if (illum < 0.47) return "Waxing Gibbous";
  if (illum < 0.53) return "Full Moon";
  if (illum < 0.72) return "Waning Gibbous";
  if (illum < 0.78) return "Last Quarter";
  return "Waning Crescent";
};

export const moonSource: SourceAdapter = {
  key: "moon-astronomy-engine",
  async fetch(window: FetchWindow): Promise<CalendarEvent[]> {
    const days = enumerateUtcDays(window.start, window.end);
    return days.map((day) => {
      const at = new AstroTime(new Date(`${day}T12:00:00Z`));
      const moonLon = EclipticGeoMoon(at).lon;
      const sunLon = SunPosition(at).elon;
      const delta = (((moonLon - sunLon) % 360) + 360) % 360;
      const illum = (1 - Math.cos((delta * Math.PI) / 180)) / 2;
      return {
        id: `moon-${day}`,
        title: phaseLabel(illum),
        description: `Moon phase estimate for ${day} (UTC), astronomy-derived from Sun-Moon elongation.`,
        date: day,
        category: "moon" as const,
        tags: ["astronomy", "moonphase"],
        confidence: "high" as const,
        source: {
          name: "astronomy-engine",
          url: "https://github.com/cosinekitty/astronomy",
          retrievedAt: new Date().toISOString(),
        },
        metadata: { illumination: illum, elongationDeg: delta },
        dedupeKey: `moon-${day}`,
      };
    });
  },
};
