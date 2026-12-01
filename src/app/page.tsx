"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { SummarySection } from "@/components/sections/SummarySection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CommandPalette } from "@/components/ui/CommandPalette";

export default function HomePage() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} setOpen={setCommandOpen} />

      <main className="flex-1">
        <HeroSection />
        <SummarySection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
