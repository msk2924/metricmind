import "./globals.css";
import { Providers } from "./providers";
export const metadata = { title:"MetricMind", description:"AI Semantic Analytics Platform" };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="en"><body><Providers>{children}</Providers></body></html>; }
