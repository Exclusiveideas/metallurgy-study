import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEE411 Exam Crash Course",
  description: "Engineering Metallurgy II & Physical Metallurgy Study Guide",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
