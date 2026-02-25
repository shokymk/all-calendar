export type EventCategory =
  | "economic"
  | "political"
  | "geographical"
  | "moon"
  | "astrology";

export type Confidence = "high" | "medium" | "low";

export interface SourceRef {
  name: string;
  url: string;
  retrievedAt: string;
  qualityNote?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: string; // UTC ISO start-of-day unless exact time known
  endDate?: string;
  category: EventCategory;
  tags: string[];
  confidence: Confidence;
  source: SourceRef;
  location?: string;
  metadata?: Record<string, unknown>;
  dedupeKey: string;
}

export interface EventStore {
  generatedAt: string;
  rangeStart: string;
  rangeEnd: string;
  events: CalendarEvent[];
}
