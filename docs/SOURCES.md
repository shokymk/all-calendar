# Sources & Provenance

## Current open/public sources

1. **USGS Earthquake Hazards (Geographical)**
   - Endpoint: `https://earthquake.usgs.gov/fdsnws/event/1/query`
   - Use: significant geographical events (earthquakes)
   - Reliability: high (official scientific feed)

2. **Federal Reserve FOMC Calendar (Economic)**
   - Page: `https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm`
   - Use: major monetary-policy meeting windows
   - Reliability: high (official institution source)

3. **Wikipedia Current Events Portal (Political)**
   - Page: `https://en.wikipedia.org/wiki/Portal:Current_events`
   - Use: public political current-events summaries
   - Reliability: medium (community-curated; cross-check advised)

4. **astronomy-engine (Moon + Astrology calculations)**
   - Repo: `https://github.com/cosinekitty/astronomy`
   - Use: astronomy-derived moon phases and astrological transit scaffolding
   - Reliability: astronomy computations high; interpretation medium/subjective

## Metadata and confidence

Every event includes:
- `source.name`, `source.url`, `source.retrievedAt`
- optional `source.qualityNote`
- `confidence` (`high|medium|low`)
- category tags and dedupe key

## Migration strategy (better/pro data)

Priority order:

1. **Economic (highest priority)**
   - Add: TradingEconomics API, Econoday, central-bank official ICS/JSON feeds
   - Goal: richer releases (CPI, NFP, GDP) with exact times and revisions

2. **Political/Geopolitical**
   - Add: GDELT 2 Events API, ACLED, official government/UN/EU calendars
   - Goal: structured event typing + regional coverage + confidence scoring

3. **Geographical/Natural hazards**
   - Add: EMSC, GDACS, NOAA/NHC severe weather feeds
   - Goal: multi-hazard coverage and impact scoring

4. **Astronomy/Moon**
   - Add: JPL/NASA ephemerides backups for cross-validation

5. **Astrology**
   - Add: Swiss Ephemeris-based paid/pro providers for exact aspect timing
   - Keep explicit disclaimer: interpretive meaning varies by school

## Adapter architecture

Each source should implement `SourceAdapter` in `src/lib/sources/common.ts` and normalize into `CalendarEvent`.
This allows staged replacement without breaking UI or storage format.
