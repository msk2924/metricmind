const BASE = process.env.NEXT_PUBLIC_API_URL ?? "/api";
export type Metric = { name:string; title:string; type:string };
export type Cube = { name:string; title:string; measures:Metric[]; dimensions:Metric[] };
export async function api<T>(path:string, init?:RequestInit):Promise<T> { const response=await fetch(`${BASE}${path}`,{...init,headers:{"Content-Type":"application/json",...init?.headers}}); if(!response.ok) throw new Error(await response.text()); return response.json() as Promise<T>; }
export const getMetadata=()=>api<{cubes:Cube[]}>("/cube/metadata");
export const runQuery=(query:object)=>api<{data:Record<string,unknown>[]}>('/cube/query',{method:'POST',body:JSON.stringify(query)});
