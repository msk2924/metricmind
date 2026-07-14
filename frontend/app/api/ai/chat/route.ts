import { cube } from "@/lib/server/cube";
export const runtime = "nodejs";
export const maxDuration = 60;
type Provider = "openai" | "groq" | "openrouter" | "ollama";
const targets: Record<Provider, { url: string; key?: string }> = {
  openai: { url: "https://api.openai.com/v1/chat/completions", key: process.env.OPENAI_API_KEY },
  groq: { url: "https://api.groq.com/openai/v1/chat/completions", key: process.env.GROQ_API_KEY },
  openrouter: { url: "https://openrouter.ai/api/v1/chat/completions", key: process.env.OPENROUTER_API_KEY },
  ollama: { url: `${process.env.OLLAMA_BASE_URL?.replace(/\/$/, "") || "http://localhost:11434"}/v1/chat/completions` }
};
export async function POST(request: Request) {
  try {
    const body = await request.json() as { provider?: Provider; model?: string; message?: string; history?: { role: "user" | "assistant"; content: string }[] };
    if (!body.message?.trim()) return Response.json({ error: "A message is required." }, { status: 400 });
    const provider = body.provider || "openai"; const target = targets[provider];
    if (!target) return Response.json({ error: "Unsupported provider." }, { status: 400 });
    if (provider !== "ollama" && !target.key) return Response.json({ error: `Missing API key for ${provider}.` }, { status: 500 });
    let semantic = "Semantic metadata could not be loaded.";
    try { semantic = JSON.stringify(await (await cube("meta")).json()).slice(0, 30000); } catch { /* query can still answer general questions */ }
    const upstream = await fetch(target.url, { method: "POST", headers: { "Content-Type": "application/json", ...(target.key ? { Authorization: `Bearer ${target.key}` } : {}) }, body: JSON.stringify({ model: body.model || "gpt-4o-mini", stream: true, messages: [{ role: "system", content: `You are MetricMind, an accurate business analyst. Use this Cube semantic context; do not invent data.\n${semantic}` }, ...(body.history || []), { role: "user", content: body.message }] }) });
    if (!upstream.ok || !upstream.body) return Response.json({ error: await upstream.text() }, { status: 502 });
    return new Response(upstream.body, { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", "X-Accel-Buffering": "no" } });
  } catch (error) { return Response.json({ error: error instanceof Error ? error.message : "Unexpected error" }, { status: 500 }); }
}
