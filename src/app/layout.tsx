import type { Metadata } from "next";
import { Poppins, Anton } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import { Toaster } from "sonner";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${poppins.variable} ${anton.variable} font-sans bg-bg-light text-ink-light dark:bg-bg-dark dark:text-ink-dark transition-colors duration-300 antialiased selection:bg-accent selection:text-white`}
      >
        <Providers>
          {children}
          <Toaster position="bottom-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
