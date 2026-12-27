// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Russo_One } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const russo = Russo_One({ weight: "400", subsets: ["latin"], variable: "--font-russo" });

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kabinet.brixta.site"),
  title: {
    default: "Kabinet — Stop uploading 10 Excel files to your AI",
    template: "%s · Kabinet",
  },
  description:
    "Import your company docs once, connect ChatGPT via read-only MCP, and give your AI full context at lightning speed.",
  openGraph: {
    type: "website",
    url: "https://kabinet.brixta.site",
    siteName: "Kabinet",
    title: "Kabinet — Give your AI the full context",
    description:
      "Stop uploading 10 Excel files every prompt. Organise your docs in Kabinet, connect ChatGPT, and analyse at lightning speed.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kabinet — Give your AI the full context",
    description:
      "Stop uploading 10 Excel files every prompt. Organise your docs in Kabinet, connect ChatGPT, and analyse at lightning speed.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${russo.variable}`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            {children}
            <Toaster richColors position="bottom-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}