import { addDays, formatISO, parseISO, startOfDay } from "date-fns";

export const toUtcDateIso = (date: Date | string) => {
  const d = typeof date === "string" ? parseISO(date) : date;
  return formatISO(startOfDay(d), { representation: "date" });
};

export const nowUtc = () => new Date();

export const rangeFromToday = (daysAhead: number) => {
  const start = toUtcDateIso(nowUtc());
  const end = toUtcDateIso(addDays(nowUtc(), daysAhead));
  return { start, end };
};

export const enumerateUtcDays = (startIso: string, endIso: string) => {
  const out: string[] = [];
  let current = parseISO(startIso);
  const end = parseISO(endIso);

  while (current <= end) {
    out.push(toUtcDateIso(current));
    current = addDays(current, 1);
  }

  return out;
};
