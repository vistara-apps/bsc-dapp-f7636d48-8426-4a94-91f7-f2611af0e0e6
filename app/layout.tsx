import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Intelligent BSC Agent",
  description: "Empowering dApps with intelligent, context-aware BSC data retrieval and automated smart contract interaction",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-textPrimary antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
