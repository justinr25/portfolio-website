import type { Metadata } from "next";
import "./globals.css";
import { profile, siteDescription } from "@/data/portfolio";

const title = `${profile.name} — ${profile.title}`;

export const metadata: Metadata = {
  title,
  description: siteDescription,
  icons: [
    { rel: "icon", url: "/icon.svg", type: "image/svg+xml" },
    { rel: "icon", url: "/icon.jpg" },
  ],
  openGraph: {
    title,
    description: siteDescription,
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
