"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { ArrowDown, ChevronRight, Play, Pause, RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/site";

interface HeroStage {
  id: number;
  label: string;
  name: string;
  subtitle: string;
  description: string;
  materialHighlight: string;
  phaseCode: string;
}

const HERO_STAGES: HeroStage[] = [
  {
    id: 1,
    label: "01",
    name: "Empty room",
    subtitle: "Raw architectural volume",
    description: "Before finishes arrive, space begins as bare concrete, natural daylight, and uncommitted boundary walls.",
    materialHighlight: "Substrate: Exposed structural screed & bare masonry",
    phaseCode: "PHASE 00-A",
  },
  {
    id: 2,
    label: "02",
    name: "Floor",
    subtitle: "Grounding the horizontal plane",
    description: "European wide-plank oak flooring is installed with continuous acoustic underlayment, establishing tactile warmth.",
    materialHighlight: "Material: 220mm brushed European oak planks",
    phaseCode: "PHASE 00-B",
  },
  {
    id: 3,
    label: "03",
    name: "Wall finishes",
    subtitle: "Breathable mineral textures",
    description: "Hand-troweled limestone plaster replaces flat commercial emulsion, creating subtle daylight shifts across walls.",
    materialHighlight: "Material: Organic mineral lime wash (#F4F1EA)",
    phaseCode: "PHASE 00-C",
  },
  {
    id: 4,
    label: "04",
    name: "Ceiling & light",
    subtitle: "Sculpting indirect ambient illumination",
    description: "Continuous perimeter shadow reveals and recessed 2700K LED coves wash the ceiling in soft, glare-free light.",
    materialHighlight: "Fixtures: 2700K High-CRI indirect linear coves",
    phaseCode: "PHASE 00-D",
  },
  {
    id: 5,
    label: "05",
    name: "Furniture & décor",
    subtitle: "Bespoke joinery & living layer",
    description: "Fluted walnut room partitions, tailored bouclé seating, and curated travertine side tables complete the space.",
    materialHighlight: "Pieces: Oiled European walnut & unfilled travertine",
    phaseCode: "PHASE 00-E",
  },
];

export function RoomAssemblyHero() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentStage = HERO_STAGES[activeStageIndex];
  const progressPercent = ((activeStageIndex + 1) / HERO_STAGES.length) * 100;

  // Next / Previous helpers
  const goToNext = useCallback(() => {
    setActiveStageIndex((prev) => (prev + 1) % HERO_STAGES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveStageIndex((prev) => (prev - 1 + HERO_STAGES.length) % HERO_STAGES.length);
  }, []);

  // Autoplay walkthrough timer
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      goToNext();
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlaying, goToNext]);

  // Keyboard navigation support (Arrow keys, numbers 1-5, Home, End)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        goToNext();
      } else if (e.key === "ArrowLeft") {
        goToPrev();
      } else if (e.key >= "1" && e.key <= "5") {
        setActiveStageIndex(parseInt(e.key, 10) - 1);
      } else if (e.key === "Home") {
        setActiveStageIndex(0);
      } else if (e.key === "End") {
        setActiveStageIndex(HERO_STAGES.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev]);

  // Touch swipe handling for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToNext(); // Swiped left -> next
      } else {
        goToPrev(); // Swiped right -> prev
      }
    }
    setTouchStartX(null);
  };

  return (
    <section
      className="relative min-h-[90vh] lg:min-h-[94vh] flex flex-col justify-between py-8 sm:py-12 border-b border-[#D9D5CB] overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Room Assembly Interactive Sequence"
    >
      {/* Screen Reader Live Announcement */}
      <div className="sr-only" aria-live="polite">
        Now viewing Stage {currentStage.label} of 05: {currentStage.name} — {currentStage.subtitle}. {currentStage.description}
      </div>

      {/* Top Section Header & Kicker */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full pt-4 sm:pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9D5CB] pb-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
              00 / ILLUSTRATIVE DESIGN CONCEPT
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#80674F]"></span>
            <span className="font-mono-tech text-xs text-[#74756E]">
              Five-Stage Assembly Sequence
            </span>
          </div>

          <a
            href="#philosophy"
            className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#74756E] hover:text-[#292B27] transition-colors self-start sm:self-auto"
          >
            <span>Skip to the website</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <h1 className="font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#292B27] leading-[1.06]">
              An empty room. A little possibility.
            </h1>
            <p className="text-sm sm:text-base text-[#80674F] font-medium leading-relaxed">
              Home interiors, modular kitchens and commercial interiors in {siteConfig.city}, Pondicherry and Cuddalore.
            </p>
            <p className="text-base sm:text-lg text-[#52544F] max-w-2xl font-normal leading-relaxed">
              We approach interior architecture as a deliberate progression. Witness how raw volume transforms into a quiet sanctuary through five sequential layers of materiality.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-start gap-3">
              <Link
                href="/gallery"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-[#242722] text-[#F4F1EA] text-sm font-semibold rounded-xs hover:bg-[#292B27] transition-colors"
              >
                Explore Our Projects
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-transparent border border-[#D9D5CB] text-[#292B27] text-sm font-medium rounded-xs hover:bg-[#FBFAF7] transition-colors"
              >
                Get a Free Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="p-4 bg-[#FBFAF7] border border-[#D9D5CB] rounded-xs text-xs space-y-2 w-full sm:w-auto shadow-subtle">
              <div className="font-mono-tech text-[#80674F] font-semibold flex items-center justify-between gap-6">
                <span>STAGE {currentStage.label} OF 05</span>
                <span className="text-[#3E6B48] flex items-center gap-1.5 font-mono-tech">
                  <span className="w-2 h-2 rounded-full bg-[#3E6B48] animate-pulse"></span>
                  Active Layer
                </span>
              </div>
              <div className="text-base font-serif-editorial text-[#292B27] font-medium">
                {currentStage.name}
              </div>
              <div className="text-[11px] font-mono-tech text-[#74756E]">
                {currentStage.materialHighlight}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Assembly Visual Frame with Interactive Architectural Canvas */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full my-8">
        <div
          ref={containerRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-[420px] sm:h-[440px] lg:h-[500px] bg-[#1F211D] rounded-xs border border-[#3E423B] overflow-hidden flex flex-col justify-between p-6 sm:p-10 shadow-elevated select-none"
        >
          {/* Stage Photography Layers (Crossfading based on activeStageIndex) */}
          {[
            { src: "/images/hero/stage-01-empty.jpg", alt: "Stage 01: Bare concrete structure and architectural shell" },
            { src: "/images/hero/stage-02-floor.jpg", alt: "Stage 02: European oak timber flooring plane" },
            { src: "/images/hero/stage-03-walls.jpg", alt: "Stage 03: Mineral limestone plaster walls" },
            { src: "/images/hero/stage-04-ceiling.jpg", alt: "Stage 04: Recessed indirect 2700K ceiling coves" },
            { src: "/images/hero/stage-05-furnished.jpg", alt: "Stage 05: Bespoke walnut joinery, linen upholstery and styling" },
          ].map((stage, idx) => (
            <div
              key={stage.src}
              className={`absolute inset-0 transition-opacity duration-700 ease-editorial ${activeStageIndex === idx ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
            >
              <img
                src={stage.src}
                alt={stage.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />
            </div>
          ))}

          {/* Frame Top Meta Strip */}
          <div className="relative z-10 flex items-center justify-between text-white/80 text-xs font-mono-tech">
            <div className="flex items-center gap-2">
              <span className="bg-white/10 px-2.5 py-1 rounded-xs backdrop-blur-sm border border-white/15">
                {currentStage.phaseCode}
              </span>
              <span className="hidden sm:inline-block text-white/60">
                PERSPECTIVE: NORTH-FACING LIVING PAVILION
              </span>
            </div>

            {/* Play/Pause Autoplay Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-xs text-xs font-mono-tech text-white border border-white/15 transition-colors focus:outline-none focus:ring-1 focus:ring-white"
                aria-label={isPlaying ? "Pause automated sequence" : "Play automated sequence"}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3 h-3 text-[#D7C6AE]" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-[#D7C6AE]" />
                    <span className="hidden sm:inline">Walkthrough</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveStageIndex(0);
                  setIsPlaying(false);
                }}
                className="p-1 text-white/60 hover:text-white rounded-xs focus:outline-none"
                title="Reset to Stage 1"
                aria-label="Reset to Stage 1"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Frame Center Content Overlay */}
          <div className="relative z-10 max-w-xl text-white space-y-3">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-widest text-[#D7C6AE] uppercase font-semibold">
              <span>Layer {currentStage.label} of 05</span>
              <span>&bull;</span>
              <span>{currentStage.subtitle}</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-normal tracking-wide text-white">
              {currentStage.name}
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-lg">
              {currentStage.description}
            </p>
          </div>

          {/* Frame Bottom Timeline & Controls */}
          <div className="relative z-10 space-y-3 pt-4 border-t border-white/15">
            {/* Visual Timeline Bar */}
            <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
              <div
                className="bg-[#D7C6AE] h-full transition-all duration-500 ease-editorial"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            {/* Stage Selector Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {HERO_STAGES.map((stage, idx) => {
                  const isActive = activeStageIndex === idx;

                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setActiveStageIndex(idx);
                        setIsPlaying(false);
                      }}
                      className={`px-3 py-1.5 text-xs font-mono-tech rounded-xs transition-all focus:outline-none focus:ring-1 focus:ring-white ${isActive
                        ? "bg-[#F4F1EA] text-[#242722] font-bold shadow-sm ring-1 ring-white"
                        : "bg-white/10 hover:bg-white/20 text-white/80 border border-white/10"
                        }`}
                      aria-pressed={isActive}
                      aria-label={`View stage ${stage.id}: ${stage.name}`}
                    >
                      <span className="font-bold mr-1">{stage.label}</span>
                      <span className="hidden sm:inline">{stage.name}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goToNext}
                className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#D7C6AE] hover:text-white transition-colors py-1"
                aria-label="Advance to next layer"
              >
                <span>Next Layer</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer Anchor */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full flex items-center justify-between text-xs font-mono-tech text-[#74756E]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#80674F]"></span>
          <span>Interactive Architectural Prototype &bull; Keyboard: Arrows or Keys 1–5</span>
        </div>
        <a
          href="#philosophy"
          className="flex items-center gap-1.5 hover:text-[#292B27] transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>

    </section>
  );
}
