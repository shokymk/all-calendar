import { NextResponse } from "next/server";
import { rangeFromToday } from "@/lib/date";
import { updateStore } from "@/lib/sources";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { daysAhead?: number };
    const daysAhead = Math.min(3650, Math.max(1, Number(body.daysAhead ?? 30)));
    const { start, end } = rangeFromToday(daysAhead);
    const store = await updateStore({ start, end });
    return NextResponse.json(store);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch updates", details: String(error) }, { status: 500 });
  }
}
