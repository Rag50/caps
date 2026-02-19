import { Inter } from "next/font/google";
import "./globals.css";

import AppShell from "./AppShell";

const inter = Inter({ subsets: ["latin"] });

// This is now a clean Server Component
export default function RootLayout({ children, loginModal }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://cdn.capsai.co" />
        <link rel="preconnect" href="https://cdn.capsai.co" crossOrigin="anonymous" />
      </head>

      <body className={`${inter.className} min-h-screen`}>
        <AppShell loginModal={loginModal}>{children}</AppShell>
      </body>
    </html>
  );
}
