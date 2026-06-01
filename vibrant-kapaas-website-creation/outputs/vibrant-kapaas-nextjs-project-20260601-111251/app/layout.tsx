import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vibrant Kapaas | Handcrafted Indian Textiles",
  description:
    "Premium handcrafted Indian cotton home textiles for modern UK homes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
