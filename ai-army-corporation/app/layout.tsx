import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AI ARMY CORPORATION | Command Center",
  description: "A unified command center for AI teams, engineering workflows and operations."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}