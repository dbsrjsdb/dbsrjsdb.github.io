import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daylist — Todo list",
  description: "A focused, simple todo list that stays in your browser.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
