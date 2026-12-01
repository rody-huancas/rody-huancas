import type { Mode, Palette } from "@/types/theme";

export const palettes: Record<Mode, Palette> = {
  dark  : {
    background : "#0d1117",
    grid       : "rgba(255,255,255,0.06)",
    frame      : "rgba(255,255,255,0.14)",
    text       : "#e6edf3",
    muted      : "#8b949e",
    soft       : "#b9c1ca",
    ring       : "rgba(255,255,255,0.22)",
    link       : "#4493f8",
    accent     : "#13a047",
    accentText : "#2fbf62",
  },
  light : {
    background : "#ffffff",
    grid       : "rgba(23,23,23,0.06)",
    frame      : "rgba(23,23,23,0.14)",
    text       : "#1f2328",
    muted      : "#59636e",
    soft       : "#424a53",
    ring       : "rgba(23,23,23,0.22)",
    link       : "#0969da",
    accent     : "#13a047",
    accentText : "#0e7a36",
  },
};

export const modes: Mode[] = ["dark", "light"];

export const CARD_FONT = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
