import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Performance Electrical & Plumbing | Modesto, CA — 340 Reviews, 22 Years",
  description: "Performance Electrical & Plumbing serves Modesto and Stanislaus County with professional residential electrical and plumbing services. 340 Google reviews. 22+ years. Same-day service available.",
  openGraph: {
    title: "Performance Electrical & Plumbing | Modesto, CA | 340 Five-Star Reviews",
    description: "22 years serving Modesto. 340 Google reviews. Electrical installation, plumbing, water heaters, and more. Call Bob Strandwold and his team today.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
