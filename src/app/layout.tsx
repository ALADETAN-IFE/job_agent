import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppLayout } from "@/components/layout/AppLayout";
import { isMockMode } from "@/lib/ai";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Job Application Assistant",
  description: "Personal job application assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const mockMode = isMockMode();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AppLayout isMockMode={mockMode}>{children}</AppLayout>
      </body>
    </html>
  );
}
