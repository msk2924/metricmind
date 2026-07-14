import { NextResponse } from "next/server";
import { cube } from "@/lib/server/cube";
import { failure } from "@/lib/server/http";
export const runtime = "nodejs";
export async function POST(request: Request) {
  try {
    const { query } = await request.json();
    if (!query || typeof query !== "object") return NextResponse.json({ error: "A semantic query is required." }, { status: 400 });
    return NextResponse.json(await (await cube("sql", { method: "POST", body: JSON.stringify({ query }) })).json());
  } catch (error) { return failure(error); }
}
