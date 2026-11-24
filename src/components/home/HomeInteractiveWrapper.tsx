"use client";

import React, { useState } from "react";
import { StyleMoodboard } from "./StyleMoodboard";
import { CaseStudyStory } from "./CaseStudyStory";
import { ProjectBriefBuilder } from "./ProjectBriefBuilder";

const STYLE_NAME_MAP: { [key: string]: string } = {
  "warm-minimal": "Warm Minimal",
  "modern-contrast": "Modern Contrast",
  "rooted-natural": "Rooted & Natural",
};

const STYLE_ID_MAP: { [key: string]: string } = {
  "Warm Minimal": "warm-minimal",
  "Modern Contrast": "modern-contrast",
  "Rooted & Natural": "rooted-natural",
};

export function HomeInteractiveWrapper() {
  const [selectedStyleId, setSelectedStyleId] = useState<string>("warm-minimal");

  const selectedStyleName = STYLE_NAME_MAP[selectedStyleId] || "Warm Minimal";

  const handleStyleChangeFromForm = (newStyleName: string) => {
    const matchedId = STYLE_ID_MAP[newStyleName];
    if (matchedId) {
      setSelectedStyleId(matchedId);
    }
  };

  return (
    <>
      <StyleMoodboard
        selectedStyleId={selectedStyleId}
        onStyleChange={(newId) => setSelectedStyleId(newId)}
      />
      <CaseStudyStory />
      <ProjectBriefBuilder
        key={selectedStyleName}
        initialStyle={selectedStyleName}
        onStyleChange={handleStyleChangeFromForm}
      />
    </>
  );
}
