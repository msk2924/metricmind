import { NextResponse } from "next/server";
export const runtime = "nodejs";
const escape = (value: unknown) => `"${String(value ?? "").replaceAll('"', '""')}"`;
export async function POST(request: Request) {
  const rows: unknown = await request.json();
  if (!Array.isArray(rows) || !rows.length || typeof rows[0] !== "object" || !rows[0]) return NextResponse.json({ error: "A non-empty array of rows is required." }, { status: 400 });
  const keys = Object.keys(rows[0] as Record<string, unknown>);
  const csv = [keys.map(escape).join(","), ...rows.map(row => keys.map(key => escape((row as Record<string, unknown>)[key])).join(","))].join("\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": "attachment; filename=metricmind-export.csv" } });
}
