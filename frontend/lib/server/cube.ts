import { createHmac } from "node:crypto";

const cubeUrl = () => {
  const value = process.env.CUBE_API_URL;
  if (!value) throw new Error("CUBE_API_URL is not configured.");
  return value.replace(/\/$/, "");
};
const base64Url = (value: string) => Buffer.from(value).toString("base64url");
function cubeToken(): string {
  if (process.env.CUBE_API_TOKEN) return process.env.CUBE_API_TOKEN;
  const secret = process.env.CUBE_API_SECRET;
  if (!secret) throw new Error("Set CUBE_API_TOKEN or CUBE_API_SECRET.");
  const now = Math.floor(Date.now() / 1000);
  const input = `${base64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }))}.${base64Url(JSON.stringify({ iat: now, exp: now + 3600 }))}`;
  return `${input}.${createHmac("sha256", secret).update(input).digest("base64url")}`;
}
export async function cube(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`${cubeUrl()}/${path.replace(/^\//, "")}`, {
    ...init, headers: { Authorization: cubeToken(), "Content-Type": "application/json", ...init?.headers }, cache: "no-store"
  });
  if (!response.ok) throw new Error(`Cube returned ${response.status}: ${await response.text()}`);
  return response;
}
