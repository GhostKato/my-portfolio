import type { Metadata } from "next";
import { Inter, Anton } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-impact",
});

export const metadata: Metadata = {
  title: "Maksym Osadchenko | Portfolio",
  description:
    "Portfolio of Maksym Osadchenko — Junior Full-Stack & Front-End Developer specializing in TypeScript, React, Next.js, Vue.js, Nuxt.js, React Native, Node.js",
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${anton.variable} scroll-smooth`}>
      <body className="font-sans bg-bg-light text-ink-light dark:bg-bg-dark dark:text-ink-dark antialiased selection:bg-accent selection:text-white">
        <Providers>
          {children}
          <Toaster position="bottom-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
