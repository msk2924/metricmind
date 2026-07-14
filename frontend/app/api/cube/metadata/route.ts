import { NextResponse } from "next/server";
import { cube } from "@/lib/server/cube";
import { failure } from "@/lib/server/http";
export const runtime = "nodejs";
export async function GET() { try { return NextResponse.json(await (await cube("meta")).json()); } catch (error) { return failure(error); } }
