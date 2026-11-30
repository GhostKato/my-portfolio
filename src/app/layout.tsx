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
  title: "Maksym Osadchenko | Fullstack & Front-End Developer",
  description:
    "Portfolio of Maksym Osadchenko — Junior Full-Stack & Front-End Developer specializing in Next.js, React, Vue.js, TypeScript, and Node.js.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${poppins.variable} ${anton.variable} font-sans bg-[#F0F0F0] text-[#292929] dark:bg-[#1E2023] dark:text-[#F0F0F0] transition-colors duration-300 antialiased selection:bg-[#00B068] selection:text-white`}
      >
        <Providers>
          {children}
          <Toaster position="bottom-right" richColors />
        </Providers>
      </body>
    </html>
  );
}
