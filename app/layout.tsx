import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mabel Jemima A | Marketing Strategy & Operations",
  description:
    "Mabel Jemima A turns marketing strategy into scalable, measurable growth systems. Explore her work across GTM, marketing operations, AI-enabled automation and integrated campaigns.",
  openGraph: {
    title: "Mabel Jemima A | Marketing Strategy & Operations",
    description:
      "Marketing strategy, operations and AI-enabled growth systems across India and the GCC.",
    type: "website"
  },
  twitter: {
    card: "summary",
    title: "Mabel Jemima A | Marketing Strategy & Operations",
    description:
      "Marketing strategy, operations and AI-enabled growth systems across India and the GCC."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
