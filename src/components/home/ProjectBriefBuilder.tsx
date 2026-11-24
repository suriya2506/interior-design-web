"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import {
  ProjectBriefData,
  formatProjectBriefText,
  generateWhatsAppLink,
} from "@/lib/whatsapp";
import {
  Check,
  MessageSquare,
  Copy,
  AlertCircle,
  Info,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

interface ProjectBriefBuilderProps {
  initialStyle?: string;
  onStyleChange?: (style: string) => void;
}

const PROPERTY_TYPES = [
  "Apartment",
  "Independent home",
  "Office",
  "Shop / showroom",
  "Other",
];

const ROOM_OPTIONS = [
  "Living room",
  "Kitchen",
  "Bedroom",
  "Complete interiors",
  "Ceiling & lighting",
  "Commercial space",
];

const BUDGET_RANGES = [
  "To be discussed",
  "Under ₹3 lakh",
  "₹3–6 lakh",
  "₹6–12 lakh",
  "Above ₹12 lakh",
];

const TIMELINE_OPTIONS = [
  "Flexible",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Planning ahead",
];

export function ProjectBriefBuilder({
  initialStyle = "Warm Minimal",
  onStyleChange,
}: ProjectBriefBuilderProps) {
  const [propertyType, setPropertyType] = useState<string>("Apartment");
  const [location, setLocation] = useState<string>("");
  const [selectedRooms, setSelectedRooms] = useState<string[]>([
    "Living room",
    "Kitchen",
  ]);
  const [budget, setBudget] = useState<string>("₹6–12 lakh");
  const [timeline, setTimeline] = useState<string>("1–3 months");
  const [style, setStyle] = useState<string>(initialStyle);
  const [notes, setNotes] = useState<string>("");

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showReview, setShowReview] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Toggle multi-select rooms
  const toggleRoom = (room: string) => {
    setSelectedRooms((prev) =>
      prev.includes(room) ? prev.filter((r) => r !== room) : [...prev, room]
    );
    if (errors.rooms) {
      setErrors((prev) => ({ ...prev, rooms: "" }));
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!propertyType) newErrors.propertyType = "Please select a property type.";
    if (!location.trim()) newErrors.location = "Please enter your city or neighbourhood.";
    if (selectedRooms.length === 0)
      newErrors.rooms = "Please select at least one room or scope area.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setShowReview(true);
      // Smooth scroll to review box
      setTimeout(() => {
        document.getElementById("review-summary-card")?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 100);
    }
  };

  const briefData: ProjectBriefData = {
    propertyType,
    location,
    rooms: selectedRooms,
    budget,
    timeline,
    style,
    notes,
  };

  const whatsAppLink = generateWhatsAppLink(briefData);
  const briefText = formatProjectBriefText(briefData);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(briefText).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    } else {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="brief-builder" className="py-16 sm:py-24 border-b border-[#D9D5CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3 border-b border-[#D9D5CB] pb-8">
          <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
            Let&apos;s Make It Yours
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl lg:text-6xl font-medium text-[#292B27] leading-tight">
            Configure Your Project Brief
          </h2>
          <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
            Specify your requirements below. Review the generated brief summary and prepare a direct consultation enquiry.
          </p>
        </div>

        {/* Builder Form Card */}
        <div className="bg-[#FBFAF7] border border-[#D9D5CB] p-6 sm:p-12 rounded-xs shadow-card">
          <form onSubmit={handleReview} className="space-y-8" noValidate>
            
            {/* 1. Property Type (Single Select) */}
            <div className="space-y-3">
              <label className="block text-xs font-mono-tech uppercase tracking-wider text-[#292B27] font-semibold">
                01 / Property Type <span className="text-[#9E3B3B]">*</span>
              </label>
              <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Property Type">
                {PROPERTY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setPropertyType(type);
                      if (errors.propertyType) setErrors((prev) => ({ ...prev, propertyType: "" }));
                    }}
                    className={`px-4 py-2.5 text-xs font-mono-tech rounded-xs border transition-all ${
                      propertyType === type
                        ? "bg-[#242722] text-[#F4F1EA] border-[#242722] font-semibold shadow-sm"
                        : "bg-[#FBFAF7] text-[#52544F] border-[#D9D5CB] hover:bg-[#F2EFE8]"
                    }`}
                    role="radio"
                    aria-checked={propertyType === type}
                  >
                    {type}
                  </button>
                ))}
              </div>
              {errors.propertyType && (
                <p className="text-xs text-[#9E3B3B] flex items-center gap-1.5 font-mono-tech">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.propertyType}</span>
                </p>
              )}
            </div>

            {/* 2. Town / Neighbourhood */}
            <div className="space-y-2">
              <label htmlFor="field-location" className="block text-xs font-mono-tech uppercase tracking-wider text-[#292B27] font-semibold">
                02 / Location / Neighbourhood <span className="text-[#9E3B3B]">*</span>
              </label>
              <input
                id="field-location"
                type="text"
                placeholder="e.g. Koramangala, [CITY] or Indiranagar"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (errors.location) setErrors((prev) => ({ ...prev, location: "" }));
                }}
                className={`w-full max-w-lg px-4 py-3 bg-[#F4F1EA] border text-sm text-[#292B27] rounded-xs focus:outline-none focus:border-[#292B27] focus:ring-1 focus:ring-[#292B27] ${
                  errors.location ? "border-[#9E3B3B]" : "border-[#D9D5CB]"
                }`}
                aria-required="true"
                aria-invalid={!!errors.location}
              />
              {errors.location && (
                <p className="text-xs text-[#9E3B3B] flex items-center gap-1.5 font-mono-tech">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.location}</span>
                </p>
              )}
            </div>

            {/* 3. Rooms / Scope (Multi-Select) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between max-w-lg">
                <label className="block text-xs font-mono-tech uppercase tracking-wider text-[#292B27] font-semibold">
                  03 / Rooms & Scope Required <span className="text-[#9E3B3B]">*</span>
                </label>
                <span className="text-xs text-[#74756E] font-mono-tech">
                  ({selectedRooms.length} selected)
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Scope of work">
                {ROOM_OPTIONS.map((room) => {
                  const isChecked = selectedRooms.includes(room);
                  return (
                    <button
                      key={room}
                      type="button"
                      onClick={() => toggleRoom(room)}
                      className={`px-4 py-2.5 text-xs font-mono-tech rounded-xs border transition-all flex items-center gap-2 ${
                        isChecked
                          ? "bg-[#80674F] text-[#F4F1EA] border-[#80674F] font-semibold shadow-sm"
                          : "bg-[#FBFAF7] text-[#52544F] border-[#D9D5CB] hover:bg-[#F2EFE8]"
                      }`}
                      aria-pressed={isChecked}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 text-[#F4F1EA]" />}
                      <span>{room}</span>
                    </button>
                  );
                })}
              </div>
              {errors.rooms && (
                <p className="text-xs text-[#9E3B3B] flex items-center gap-1.5 font-mono-tech">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.rooms}</span>
                </p>
              )}
            </div>

            {/* 4. Budget & Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
              <div className="space-y-2">
                <label htmlFor="field-budget" className="block text-xs font-mono-tech uppercase tracking-wider text-[#292B27] font-semibold">
                  04 / Estimated Budget
                </label>
                <select
                  id="field-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F4F1EA] border border-[#D9D5CB] text-sm text-[#292B27] rounded-xs focus:outline-none focus:border-[#292B27]"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="field-timeline" className="block text-xs font-mono-tech uppercase tracking-wider text-[#292B27] font-semibold">
                  05 / Preferred Timeline
                </label>
                <select
                  id="field-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F4F1EA] border border-[#D9D5CB] text-sm text-[#292B27] rounded-xs focus:outline-none focus:border-[#292B27]"
                >
                  {TIMELINE_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 5. Style Direction (Synchronized) */}
            <div className="space-y-2 max-w-lg">
              <label htmlFor="field-style" className="block text-xs font-mono-tech uppercase tracking-wider text-[#292B27] font-semibold">
                06 / Design Style Direction
              </label>
              <select
                id="field-style"
                value={style}
                onChange={(e) => {
                  const newStyle = e.target.value;
                  setStyle(newStyle);
                  if (onStyleChange) onStyleChange(newStyle);
                }}
                className="w-full px-4 py-3 bg-[#F4F1EA] border border-[#D9D5CB] text-sm text-[#292B27] rounded-xs focus:outline-none focus:border-[#292B27]"
              >
                <option value="Warm Minimal">Warm Minimal (Walnut, Linen & Travertine)</option>
                <option value="Modern Contrast">Modern Contrast (Black Steel & Smoked Oak)</option>
                <option value="Rooted & Natural">Rooted & Natural (Terracotta, Teak & Sage)</option>
              </select>
              <p className="text-[11px] text-[#74756E] font-mono-tech">
                Synchronized with the interactive moodboard above.
              </p>
            </div>

            {/* 6. Notes & Dimensions */}
            <div className="space-y-2 max-w-2xl">
              <label htmlFor="field-notes" className="block text-xs font-mono-tech uppercase tracking-wider text-[#292B27] font-semibold">
                07 / Room Dimensions & Special Notes (Optional)
              </label>
              <textarea
                id="field-notes"
                rows={3}
                placeholder="e.g. 1,600 sq.ft 3BHK flat; ceiling height 10ft; handover expected next month..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 bg-[#F4F1EA] border border-[#D9D5CB] text-sm text-[#292B27] rounded-xs focus:outline-none focus:border-[#292B27]"
              />
            </div>

            {/* Submit / Review Action Button */}
            <div className="pt-4 border-t border-[#EAE6DE] flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="px-8 py-4 bg-[#242722] text-[#F4F1EA] text-sm font-medium rounded-xs hover:bg-[#191B17] transition-all flex items-center gap-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#292B27] focus:ring-offset-2"
              >
                <span>Review my project brief</span>
                <CheckCircle2 className="w-4 h-4 text-[#D7C6AE]" />
              </button>
            </div>

          </form>

          {/* Review Summary Panel */}
          {showReview && (
            <div
              id="review-summary-card"
              className="mt-10 p-6 sm:p-8 bg-[#F4F1EA] border border-[#D9D5CB] rounded-xs space-y-6 animate-in fade-in duration-300"
            >
              <div className="flex items-center justify-between border-b border-[#D9D5CB] pb-4">
                <div className="space-y-1">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[#80674F] font-semibold">
                    Review Brief Summary
                  </span>
                  <h3 className="font-serif-editorial text-2xl text-[#292B27]">
                    Ready to Connect with FORMA Studio
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReview(false)}
                  className="text-xs font-mono-tech text-[#74756E] hover:text-[#292B27] underline"
                >
                  Edit Brief
                </button>
              </div>

              {/* Formatted Text Box */}
              <pre className="p-4 bg-[#FBFAF7] border border-[#D9D5CB] rounded-xs font-mono-tech text-xs text-[#292B27] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {briefText}
              </pre>

              {/* Contact Actions */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap items-center gap-4">
                  {whatsAppLink ? (
                    <a
                      href={whatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#3E6B48] text-white text-xs font-medium rounded-xs hover:bg-[#34593D] transition-colors shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Open WhatsApp with Draft</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  ) : (
                    <div className="p-3 bg-[#EFE8DD] border border-[#D9D5CB] rounded-xs text-xs text-[#80674F] flex items-center gap-2">
                      <Info className="w-4 h-4 shrink-0" />
                      <span>
                        Safe demo mode: WhatsApp number is currently unconfigured ([STUDIO_PHONE]). Use &ldquo;Copy Brief Text&rdquo; below.
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent border border-[#292B27] text-[#292B27] text-xs font-medium rounded-xs hover:bg-[#292B27]/5 transition-colors"
                  >
                    <Copy className="w-4 h-4 text-[#80674F]" />
                    <span>{copied ? "Copied to Clipboard!" : "Copy Brief Text"}</span>
                  </button>
                </div>

                <p className="text-[11px] font-mono-tech text-[#74756E]">
                  * Note: WhatsApp merely opens with your prefilled draft for review. No message is dispatched without your confirmation.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
