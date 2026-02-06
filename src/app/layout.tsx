import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Conduit",
  description: "A conduit for your thoughts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
