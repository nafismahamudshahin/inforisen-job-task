import type { Metadata } from "next";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inforisen – World's Best & Cheapest SMM Panel Services Provider",
  description:
    "Inforisen is the #1 global growth platform for cheap SMM panel services. Followers, likes, views and more across every social platform.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark antialiased">
      <body className="min-h-screen overflow-x-clip bg-black text-white">{children}</body>
    </html>
  );
}
