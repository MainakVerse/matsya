import type { Metadata, Viewport } from "next";
import { Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

// Global display font for all headers/subheaders — exposed as --font-heading,
// wired to the `font-heading` Tailwind utility (see tailwind.config.ts).
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Matsya — AI Business Analyst",
  description: "Matsya grounds AI assistants in real business logic. Meaning can't be recovered downstream — only preserved upstream.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

// Next's default viewport omits viewport-fit; set it explicitly so the layout
// respects notched-device safe areas and never zooms out on small screens.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Root layout stays chrome-free: the landing page owns its own nav/footer,
// and /panel owns its own app shell in app/panel/layout.tsx.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={playfairDisplay.variable}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
