"use client";
import { motion } from "framer-motion";
import { BarChart3, Bot, Database, FileText, Gauge, Plus, Search, Settings, Sparkles } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [{ m: "Jan", revenue: 128 }, { m: "Feb", revenue: 156 }, { m: "Mar", revenue: 142 }, { m: "Apr", revenue: 184 }, { m: "May", revenue: 208 }, { m: "Jun", revenue: 234 }];
const navigation = [[Gauge, "Overview"], [Bot, "AI Analyst"], [Database, "Cube Explorer"], [BarChart3, "Metrics"], [FileText, "Reports"], [Settings, "Settings"]] as const;
const prompts = ["Why did revenue increase this month?", "Compare retention by acquisition channel", "Show my best performing products"];
const cards = [["Revenue", "$2.4M", "+18.2%"], ["Active customers", "12,846", "+6.4%"], ["Conversion rate", "4.82%", "+0.6%"], ["Pipeline", "$8.1M", "+12.1%"]];

export default function Home() {
  return <main className="min-h-screen bg-canvas">
    <aside className="fixed inset-y-0 w-64 border-r border-line bg-[#0b101a] p-5">
      <div className="mb-10 flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-xl bg-mint text-xl font-black text-canvas">M</div><div><p className="font-semibold">MetricMind</p><p className="text-xs text-slate-500">Semantic analytics</p></div></div>
      <button className="mb-5 flex w-full items-center gap-2 rounded-lg bg-mint px-3 py-2 text-sm font-semibold text-canvas"><Plus size={16} />New analysis</button>
      <nav className="space-y-1">{navigation.map(([Icon, label], i) => <button key={label} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${i === 0 ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}><Icon size={17} />{label}</button>)}</nav>
      <div className="absolute bottom-5 text-xs text-slate-500">Acme workspace<br /><span className="text-mint">● Cube Cloud connected</span></div>
    </aside>
    <section className="ml-64"><header className="flex h-16 items-center justify-between border-b border-line px-8"><div className="flex items-center gap-2 text-sm text-slate-400"><Search size={16} />Search analyses, metrics, and chats</div><div className="rounded-full border border-line px-3 py-1 text-xs text-slate-300">Enterprise</div></header>
      <div className="mx-auto max-w-7xl p-8"><motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex items-end justify-between"><div><p className="mb-2 text-sm text-mint">TUESDAY, JULY 14</p><h1 className="text-3xl font-semibold tracking-tight">Good morning, Alex.</h1><p className="mt-2 text-slate-400">Your business pulse is ready to explore.</p></div><button className="rounded-lg border border-line px-4 py-2 text-sm text-slate-200">Customize dashboard</button></motion.div>
        <div className="mb-6 grid gap-4 md:grid-cols-4">{cards.map(([label, value, change]) => <div key={label} className="rounded-xl border border-line bg-panel p-5 shadow-glow"><p className="text-sm text-slate-400">{label}</p><p className="mt-3 text-2xl font-semibold">{value}</p><p className="mt-2 text-xs text-mint">↑ {change} vs. last period</p></div>)}</div>
        <div className="grid gap-6 lg:grid-cols-3"><div className="rounded-xl border border-line bg-panel p-5 lg:col-span-2"><div className="mb-5 flex justify-between"><div><h2 className="font-medium">Revenue trend</h2><p className="text-sm text-slate-500">Monthly recurring revenue</p></div><span className="text-sm text-slate-400">Last 6 months</span></div><div className="h-72"><ResponsiveContainer><BarChart data={data}><CartesianGrid stroke="#222a3a" vertical={false} /><XAxis dataKey="m" stroke="#718096" tickLine={false} axisLine={false} /><YAxis stroke="#718096" tickLine={false} axisLine={false} /><Tooltip contentStyle={{ background: "#101522", border: "1px solid #222a3a", borderRadius: 8 }} /><Bar dataKey="revenue" fill="#9cf0d0" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
          <div className="rounded-xl border border-line bg-panel p-5"><div className="mb-5 flex items-center gap-2"><Sparkles className="text-mint" size={18} /><h2 className="font-medium">Ask MetricMind</h2></div><p className="mb-4 text-sm leading-6 text-slate-400">Explore your Cube semantic layer with a business question.</p><div className="space-y-2">{prompts.map(prompt => <button key={prompt} className="w-full rounded-lg border border-line p-3 text-left text-sm text-slate-300 hover:border-mint/50">{prompt}</button>)}</div><div className="mt-5 rounded-lg bg-white/5 p-3 text-sm text-slate-500">Ask anything about your data…</div></div>
        </div></div>
    </section>
  </main>;
}
