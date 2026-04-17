import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediPlaner",
  description:
    "Webseite zur Verwaltung der Medikation von Eltern inklusive Phasen, Tagesplan und Warnhinweisen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
