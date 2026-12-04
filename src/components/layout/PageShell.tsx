"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { ScrollToTopButton } from "@/components/ui/ScrollToTopButton";

interface PageShellProps {
  children: React.ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} setOpen={setCommandOpen} />
      {children}
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}
