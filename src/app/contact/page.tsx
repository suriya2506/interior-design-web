import { siteConfig } from "@/config/site";
import { Phone, Mail, MapPin, Clock, Info } from "lucide-react";
import type { Metadata } from "next";
import { ProjectBriefBuilder } from "@/components/home/ProjectBriefBuilder";

export const metadata: Metadata = {
  title: "Contact & Project Brief",
  description: "Initiate your interior design consultation with FORMA Studio.",
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-16">

      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <span className="font-mono-tech text-xs tracking-widest text-[#80674F] uppercase font-semibold">
          Initiate a Conversation
        </span>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl text-[#292B27] font-medium leading-tight">
          Discuss Your Space
        </h1>
        <p className="text-base sm:text-lg text-[#52544F] leading-relaxed">
          Every thoughtful interior starts with an unhurried consultation. Share your property type, approximate dimensions, and timeline.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Contact Info & Studio Policy */}
        <div className="lg:col-span-5 space-y-8 bg-[#FBFAF7] border border-[#D9D5CB] p-8 sm:p-10 rounded-xs shadow-subtle">
          <div className="space-y-4">
            <h2 className="font-serif-editorial text-2xl text-[#292B27] font-medium">
              Studio Coordinates
            </h2>
            <p className="text-xs text-[#74756E] leading-relaxed">
              {siteConfig.note}
            </p>
          </div>

          <div className="space-y-4 text-xs text-[#52544F] pt-4 border-t border-[#EAE6DE]">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#80674F] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono-tech text-[#74756E] block">Location</span>
                <span>{siteConfig.city} &bull; {siteConfig.address}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#80674F] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono-tech text-[#74756E] block">Studio Consultations</span>
                <span>{siteConfig.hours}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#80674F] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono-tech text-[#74756E] block">Telephone</span>
                <span className="font-mono-tech">{siteConfig.phone}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#80674F] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono-tech text-[#74756E] block">Email Enquiries</span>
                <span className="font-mono-tech">{siteConfig.email}</span>
              </div>
            </div>
          </div>

          {/* Demo Safeguard Notice */}
          <div className="p-4 bg-[#F4F1EA] border border-[#D9D5CB] rounded-xs flex items-start gap-2.5 text-[11px] text-[#74756E]">
            <Info className="w-4 h-4 text-[#80674F] shrink-0 mt-0.5" />
            <span>
              This is an illustrative portfolio demo. Contact telephone and address details are configurable placeholders and do not route to real individuals.
            </span>
          </div>
        </div>

        {/* Project Brief Builder */}
        <div id="brief" className="lg:col-span-7 bg-[#FBFAF7] border border-[#D9D5CB] rounded-xs shadow-subtle overflow-hidden">
          <ProjectBriefBuilder />
        </div>

      </div>

    </div>
  );
}
