import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Savings Rate Comparison",
  description: "Compare deposit rates from banks across Europe",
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
