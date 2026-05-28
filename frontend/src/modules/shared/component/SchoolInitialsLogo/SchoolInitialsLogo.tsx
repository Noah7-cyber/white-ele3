"use client";

import React, { useMemo } from "react";
import clsx from "clsx";

// Elegant fonts for schools (loaded via generic fallbacks or common google fonts)
// In practice, since we don't know if these fonts are loaded, we will use a mix of standard
// system fonts and some elegant generic families.
const FONTS = [
  "Georgia, serif",
  "'Playfair Display', serif",
  "'Merriweather', serif",
  "'Cinzel', serif",
  "'Montserrat', sans-serif",
  "Impact, sans-serif",
  "'Trebuchet MS', sans-serif",
  "'Comic Sans MS', cursive",
  "'Brush Script MT', cursive",
];

// Aesthetic color palettes (background and text color)
const PALETTES = [
  { bg: "#0F172A", text: "#F8FAFC" }, // Slate 900
  { bg: "#312E81", text: "#EEF2FF" }, // Indigo 900
  { bg: "#831843", text: "#FDF2F8" }, // Pink 900
  { bg: "#14532D", text: "#F0FDF4" }, // Green 900
  { bg: "#701A75", text: "#FDF4FF" }, // Fuchsia 900
  { bg: "#0C4A6E", text: "#F0F9FF" }, // Sky 900
  { bg: "#7C2D12", text: "#FFF7ED" }, // Orange 900
  { bg: "#4C1D95", text: "#F5F3FF" }, // Violet 900
  { bg: "#008080", text: "#FFFFFF" }, // Brand Teal
  { bg: "#E11D48", text: "#FFF1F2" }, // Rose 600
];

interface SchoolInitialsLogoProps {
  name: string;
  className?: string;
}

// Pseudo-random number generator based on string
const seededRandom = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return () => {
    hash = Math.sin(hash) * 10000;
    return hash - Math.floor(hash);
  };
};

export const SchoolInitialsLogo: React.FC<SchoolInitialsLogoProps> = ({ name, className }) => {
  const { initials, palette, font } = useMemo(() => {
    const cleanName = (name || "School").trim();
    const words = cleanName.split(/\s+/).filter(Boolean);
    let init = "";

    if (words.length >= 2) {
      init = (words[0]![0] || "") + (words[1]![0] || "");
    } else if (words.length === 1) {
      init = words[0]!.substring(0, 2);
    } else {
      init = "SC";
    }

    init = init.toUpperCase();

    // Use a hash of the name to pick consistent styling
    const rand = seededRandom(cleanName);

    const paletteIndex = Math.floor(Math.abs(rand()) * PALETTES.length) % PALETTES.length;
    const fontIndex = Math.floor(Math.abs(rand()) * FONTS.length) % FONTS.length;

    return {
      initials: init,
      palette: PALETTES[paletteIndex] || PALETTES[0],
      font: FONTS[fontIndex] || FONTS[0],
    };
  }, [name]);

  return (
    <div
      className={clsx(
        "flex items-center justify-center rounded-full overflow-hidden shrink-0",
        className
      )}
      style={{
        backgroundColor: palette.bg,
        color: palette.text,
        fontFamily: font,
        fontWeight: "bold",
        // The font size should ideally scale with the container size,
        // using 'cqw' or simple ems. Using 40% of container height for now,
        // or a default class-based sizing.
      }}
    >
      <span className="tracking-wide text-[0.4em]" style={{ fontSize: "50%" }}>
        {initials}
      </span>
    </div>
  );
};