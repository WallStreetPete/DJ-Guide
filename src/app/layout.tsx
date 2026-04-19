import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "DJ Guide — FLX4 + rekordbox open format encyclopedia",
  description:
    "A holistic, encyclopedia-style guide to DJing on the Pioneer DDJ-FLX4 with rekordbox. Beatmatching, transitions, stems, scratching, open-format craft. Curated YouTube tutorials per topic.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg text-zinc-100 font-sans">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </body>
    </html>
  );
}
