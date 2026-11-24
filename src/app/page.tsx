import { RoomAssemblyHero } from "@/components/home/RoomAssemblyHero";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { ServicesAccordion } from "@/components/home/ServicesAccordion";
import { DetailExplorer } from "@/components/home/DetailExplorer";
import { HomeInteractiveWrapper } from "@/components/home/HomeInteractiveWrapper";
import { StudioNote } from "@/components/home/StudioNote";
import { ProcessOverview } from "@/components/home/ProcessOverview";
import { FAQ } from "@/components/home/FAQ";
import { JournalPreview } from "@/components/home/JournalPreview";
import { ClosingCTA } from "@/components/home/ClosingCTA";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* 00 / The Making of a Room (Five-Stage Assembly Hero) */}
      <RoomAssemblyHero />

      {/* 01 / The Way We See It (Studio Philosophy & Visual Entry Cards) */}
      <PhilosophySection />

      {/* 02 / Our Practice (Three Expandable Service Pillars & 12 Disciplines) */}
      <ServicesAccordion />

      {/* The Details Make the Room (Interactive Numbered Hotspots Explorer) */}
      <DetailExplorer />

      {/* Shared Style State Container:
          - Find Your Starting Point (Dynamic Material Moodboard)
          - From Brief to Design (Sample Case Study Story)
          - Let's Make It Yours (Validated Project Brief Builder)
      */}
      <HomeInteractiveWrapper />

      {/* 03 / A Note From the Studio (Editorial Reflection) */}
      <StudioNote />

      {/* From Idea to Interior (Four-Step Process Grid) */}
      <ProcessOverview />

      {/* Before We Begin (Frequently Discussed Accordions) */}
      <FAQ />

      {/* 04 / The Notebook (Three Editorial Journal Previews) */}
      <JournalPreview />

      {/* Final Conversion Banner */}
      <ClosingCTA />
    </div>
  );
}
