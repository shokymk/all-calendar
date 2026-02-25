import { enumerateUtcDays } from "@/lib/date";
import type { CalendarEvent } from "@/lib/types";
import type { FetchWindow, SourceAdapter } from "./common";
import { AstroTime, EclipticGeoMoon, SunPosition } from "astronomy-engine";

const SIGNS = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];

const zodiac = (lon: number) => SIGNS[Math.floor((((lon % 360) + 360) % 360) / 30)] ?? "Unknown";

export const astrologySource: SourceAdapter = {
  key: "astrology-astroengine",
  async fetch(window: FetchWindow): Promise<CalendarEvent[]> {
    const days = enumerateUtcDays(window.start, window.end);
    const events: CalendarEvent[] = [];

    let prevSunSign = "";

    for (const day of days) {
      const at = new AstroTime(new Date(`${day}T12:00:00Z`));
      const sunLon = SunPosition(at).elon;
      const moonLon = EclipticGeoMoon(at).lon;
      const sunSign = zodiac(sunLon);
      const moonSign = zodiac(moonLon);

      events.push({
        id: `astro-moon-${day}`,
        title: `Moon in ${moonSign}`,
        description:
          "Astronomy-derived ecliptic longitude converted to zodiac sign. Interpretive astrology meaning varies by tradition.",
        date: day,
        category: "astrology",
        tags: ["astrology", "moon-sign", "interpretive"],
        confidence: "medium",
        source: {
          name: "astronomy-engine",
          url: "https://github.com/cosinekitty/astronomy",
          retrievedAt: new Date().toISOString(),
          qualityNote: "Astronomy calculations are precise; astrological interpretation is subjective.",
        },
        metadata: { moonLongitude: moonLon },
        dedupeKey: `astrology-moon-sign-${day}`,
      });

      if (sunSign !== prevSunSign) {
        events.push({
          id: `astro-sun-ingress-${day}`,
          title: `Sun ingress: ${sunSign}`,
          description:
            "Approximate day when tropical zodiac Sun sign changes based on solar ecliptic longitude.",
          date: day,
          category: "astrology",
          tags: ["astrology", "sun-ingress", "transit"],
          confidence: "medium",
          source: {
            name: "astronomy-engine",
            url: "https://github.com/cosinekitty/astronomy",
            retrievedAt: new Date().toISOString(),
            qualityNote: "Event timing is astronomy-derived; interpretation is tradition-dependent.",
          },
          metadata: { sunLongitude: sunLon, sign: sunSign },
          dedupeKey: `astrology-sun-ingress-${day}-${sunSign}`,
        });
      }

      prevSunSign = sunSign;
    }

    return events;
  },
};
