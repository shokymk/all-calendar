import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "All Calendar",
  description: "Economic, political, geographical, moon and astrology events in one premium timeline.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
