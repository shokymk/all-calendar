import { CalendarClient } from "@/components/calendar/calendar-client";
import { Card } from "@/components/ui/card";
import { rangeFromToday } from "@/lib/date";
import { readStore, updateStore } from "@/lib/sources";

export default async function Home() {
  let store = await readStore();
  if (!store) {
    const { start, end } = rangeFromToday(90);
    store = await updateStore({ start, end });
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#334155,_transparent_40%),radial-gradient(circle_at_top_right,_#0f766e,_transparent_40%),linear-gradient(135deg,_#020617,_#0f172a)] p-4 sm:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <Card className="p-6">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">All Calendar</h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-200 sm:text-base">
            A multi-domain calendar blending economics, politics, geography, moon cycles, and astrology with transparent source provenance.
          </p>
        </Card>

        <CalendarClient initialEvents={store.events} />
      </div>
    </main>
  );
}
