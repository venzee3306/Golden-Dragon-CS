import { Inter } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ToasterProvider } from "@/components/providers/ToasterProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "Golden Dragon CS",
  description: "Customer Service Dashboard for Golden Dragon Casino",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} dark h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-zinc-950 text-zinc-100">
        <TooltipProvider>
          {children}
          <ToasterProvider />
        </TooltipProvider>
      </body>
    </html>
  );
}
