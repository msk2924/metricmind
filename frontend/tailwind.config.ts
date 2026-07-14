import type { Config } from "tailwindcss";
export default { content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"], theme:{extend:{colors:{canvas:"#080b12",panel:"#101522",line:"#222a3a",mint:"#9cf0d0"},boxShadow:{glow:"0 0 40px rgba(156,240,208,.12)"}}}, plugins:[] } satisfies Config;
