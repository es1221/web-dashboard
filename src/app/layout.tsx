import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Web Dashboard",
  description: "A personal dashboard with weather, quotes, and tasks",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 antialiased">{children}</body>
    </html>
  );
}
