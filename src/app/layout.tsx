import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FluidBackground } from "@/components/canvas/fluid-background";
import { Particles } from "@/components/canvas/particles";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | NTORIC",
    default: "NTORIC | Intelligent Software Engineering",
  },
  description: "Building production-grade global SaaS platforms. We engineer intelligent digital infrastructure for the next decade.",
  authors: [{ name: "NTORIC Engineering" }],
  creator: "NTORIC",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7FAFB" },
    { media: "(prefers-color-scheme: dark)", color: "#07171B" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen font-sans antialiased",
          inter.variable,
          manrope.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col bg-background">
            <FluidBackground className="z-0" />
            <div className="fixed inset-0 z-0 pointer-events-none">
              <Particles className="absolute inset-0" quantity={40} color="var(--primary)" />
            </div>
            <div className="relative z-10 flex flex-col flex-1">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
