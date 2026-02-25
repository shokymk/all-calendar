"use client";

import { useMemo, useState, useTransition } from "react";
import { addMonths, eachDayOfInterval, endOfMonth, format, isSameMonth, parseISO, startOfMonth } from "date-fns";
import type { CalendarEvent } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function CalendarClient({ initialEvents }: { initialEvents: CalendarEvent[] }) {
  const [events, setEvents] = useState(initialEvents);
  const [month, setMonth] = useState(startOfMonth(new Date()));
  const [selected, setSelected] = useState<CalendarEvent | null>(null);
  const [daysAhead, setDaysAhead] = useState("30");
  const [pending, startTransition] = useTransition();

  const monthDays = useMemo(() => {
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    return eachDayOfInterval({ start, end });
  }, [month]);

  const byDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const e of events) {
      const key = e.date.slice(0, 10);
      map.set(key, [...(map.get(key) ?? []), e]);
    }
    return map;
  }, [events]);

  const refresh = () => {
    const days = Number(daysAhead);
    if (!Number.isFinite(days) || days < 1 || days > 3650) return;

    startTransition(async () => {
      const res = await fetch("/api/fetch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ daysAhead: days }),
      });
      if (!res.ok) return;
      const payload = (await res.json()) as { events: CalendarEvent[] };
      setEvents(payload.events);
    });
  };

  return (
    <div className="space-y-6">
      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-50">{format(month, "MMMM yyyy")}</h2>
            <p className="text-sm text-slate-300">UTC-normalized event timeline</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setMonth(addMonths(month, -1))}>Prev</Button>
            <Button variant="outline" size="sm" onClick={() => setMonth(addMonths(month, 1))}>Next</Button>
          </div>
        </div>
      </Card>

      <Card className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Input value={daysAhead} onChange={(e) => setDaysAhead(e.target.value)} type="number" min={1} max={3650} />
          <Button onClick={refresh} disabled={pending}>{pending ? "Fetching..." : "Fetch updates"}</Button>
          <p className="self-center text-sm text-slate-300">Horizon in days (e.g. 7, 30, 90, 365)</p>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
        {monthDays.map((d) => {
          const key = format(d, "yyyy-MM-dd");
          const list = byDate.get(key) ?? [];
          return (
            <Card key={key} className="min-h-36 p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-100">{format(d, "d")}</p>
                <p className="text-[10px] text-slate-400">{format(d, "EEE")}</p>
              </div>
              <div className="space-y-1.5">
                {list.slice(0, 3).map((e) => (
                  <button key={e.id} onClick={() => setSelected(e)} className="w-full rounded-lg border border-white/15 bg-white/5 px-2 py-1 text-left text-xs text-slate-100 transition hover:bg-white/15">
                    <span className="line-clamp-1">{e.title}</span>
                  </button>
                ))}
                {list.length > 3 && <p className="text-xs text-slate-300">+{list.length - 3} more</p>}
                {list.length === 0 && isSameMonth(d, month) && <p className="text-xs text-slate-500">No events</p>}
              </div>
            </Card>
          );
        })}
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          {selected && (
            <div className="space-y-3">
              <DialogTitle className="text-xl font-semibold">{selected.title}</DialogTitle>
              <div className="flex gap-2">
                <Badge category={selected.category}>{selected.category}</Badge>
                <Badge>{selected.confidence} confidence</Badge>
              </div>
              <p className="text-sm text-slate-200">{selected.description}</p>
              <p className="text-sm text-slate-300">Date: {format(parseISO(`${selected.date}T00:00:00Z`), "PPP")} (UTC)</p>
              <a href={selected.source.url} target="_blank" className="text-sm text-sky-300 underline underline-offset-2" rel="noreferrer">Source: {selected.source.name}</a>
              {selected.source.qualityNote && <p className="text-xs text-amber-200">Note: {selected.source.qualityNote}</p>}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
