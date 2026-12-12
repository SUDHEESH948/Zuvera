import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurelia Private Reserve | A Sanctuary in Udaipur",
  description: "Discover a world of refined luxury, exceptional comfort and unforgettable moments at Aurelia Private Reserve, Udaipur.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
