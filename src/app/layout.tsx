import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zuvera Luxury Suites | A Refined Stay in Udaipur",
  description: "Discover Zuvera Luxury Suites: thoughtfully designed rooms, warm hospitality and memorable stays in Udaipur.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
