import type { Metadata } from "next";
import { fontClassNames } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "CharanVandan",
  description:
    "CharanVandan — spiritual seva, education, and compassionate community upliftment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontClassNames} h-full`}>
      <body className="min-h-full flex flex-col bg-ivory text-dark font-body antialiased scroll-smooth selection:bg-saffron selection:text-white">
        {children}
      </body>
    </html>
  );
}
