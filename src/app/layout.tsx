import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Organize your study material and build a steady learning habit.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
