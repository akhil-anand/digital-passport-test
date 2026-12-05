import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "DPP App | Digital Product Passports", template: "%s | DPP App" },
  description: "Create and share product passports covering origin, materials, care and recycling.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
