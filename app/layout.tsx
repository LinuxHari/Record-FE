import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/toast";
import { cn } from "cn";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Record",
  description: "A knowledge base to assist you",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(inter.variable, inter.className, "h-full antialiased")}
    >
      <body className="min-h-full flex flex-col">{children}</body>
      <Toaster />
    </html>
  );
}
