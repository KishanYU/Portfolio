import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kishan Y U — Portfolio",
  description: "The portfolio of Kishan Y U, a computer science student and developer.",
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
