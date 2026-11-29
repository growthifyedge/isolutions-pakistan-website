// PDP colour swatches (Owner-approved 2026-11-29): a display-only mapping from a stored colour name to a swatch fill.
// Never changes or normalises the stored name — the name itself is always shown as text and in the accessible label.
// Order: whole marketing name → last known colour word in the name → neutral fallback (never a guessed colour).

export type ColourSwatch = {
  /** CSS background value (a colour or a gradient). */
  fill: string;
  /** True for very light fills that need a visible rim on a white page. */
  light: boolean;
  /** False when the name was not recognised and the neutral fallback is used. */
  known: boolean;
};

const metal = (from: string, to: string) => `linear-gradient(135deg, ${from} 0%, ${to} 55%, ${from} 100%)`;

// Whole names (lower case, single spaces). Marketing names whose last word would mislead, plus common brand finishes.
const PHRASES: Record<string, string> = {
  "royal orange": "#F0893F",
  "sunset orange": "#F2793B",
  "solar orange": "#F57C2B",
  "cobalt violet": "#5B4FA8",
  "light violet": "#B9A7E6",
  "sky blue": "#7DB7E8",
  "ice blue": "#BFE3F2",
  "icy blue": "#BFE3F2",
  icyblue: "#BFE3F2",
  "light blue": "#A9CBEB",
  "navy blue": "#1F2F5C",
  "dark blue": "#1F3A6B",
  "shadow blue": "#3F5672",
  "glacier mint": "#BFE6D6",
  "arctic mist": "#E6ECEF",
  "arctic white": "#F7F8F8",
  "titanium white": "#EDEEEA",
  "titanium pearl": "#E8E4DC",
  "jet black": "#0C0C0C",
  "midnight black": "#121417",
  "phantom black": "#1B1C1E",
  "space black": "#1F2023",
  "space grey": "#5E6166",
  "space gray": "#5E6166",
  "grey green": "#8A9A8C",
  "forest green": "#2F5D43",
  "sunrise gold": "#E5C07B",
  "rose gold": metal("#E8B4A6", "#F6D7CD"),
  "natural titanium": metal("#BDB6AA", "#DCD6CB"),
  "desert titanium": metal("#C8AE90", "#E3D3BF"),
  "black titanium": metal("#2E2E30", "#4A4A4D"),
  "white titanium": metal("#E6E4DF", "#F7F6F2"),
  "blue titanium": metal("#3E4B5C", "#66768A"),
};

// Single colour words (the last recognised word of a name wins: "Royal Orange" → orange).
const WORDS: Record<string, string> = {
  black: "#111111",
  white: "#FFFFFF",
  silver: metal("#C9CCD0", "#EEF0F2"),
  grey: "#8E9399",
  gray: "#8E9399",
  graphite: "#3C3F44",
  charcoal: "#36393D",
  green: "#2E8B57",
  mint: "#A8E0C8",
  pistachio: "#B5D39A",
  olive: "#708238",
  lime: "#9BCB3C",
  emerald: "#1F8A5B",
  jade: "#3FA37E",
  forest: "#2F5D43",
  envy: "#5E7A5C",
  teal: "#1E8C8C",
  cyan: "#3FC1D6",
  aqua: "#5FD3D9",
  blue: "#2F6FD1",
  blueberry: "#4A5BA8",
  navy: "#1F2F5C",
  sapphire: "#24418F",
  indigo: "#3F3D9E",
  cobalt: "#2847A6",
  purple: "#7A4FB0",
  violet: "#7F5BC4",
  volt: "#7F5BC4",
  lilac: "#C3A6DD",
  lavender: "#B9A6DE",
  pink: "#F2A7C3",
  rose: "#E89AAE",
  coral: "#F08A76",
  peach: "#F6C1A0",
  red: "#D33A32",
  orange: "#F28A3C",
  yellow: "#F4D03F",
  gold: metal("#D4AF37", "#F3DC8B"),
  champagne: "#E9D9B6",
  cream: "#F3EAD3",
  beige: "#E6D8C0",
  brown: "#7B5136",
  bronze: metal("#9C6B3E", "#C89A6A"),
  copper: metal("#B06A3B", "#D9925F"),
  wood: "#8A5A3B",
  titanium: metal("#9EA1A3", "#D3D5D6"),
  platinum: metal("#D9DADB", "#F3F4F4"),
  starlight: "#F1EADF",
  midnight: "#1C2330",
  obsidian: "#1A1A1D",
  onyx: "#15161A",
  natural: "#D8CFC1",
};

const NEUTRAL = "repeating-linear-gradient(135deg, #E4E7E5 0 4px, #F4F5F4 4px 8px)";

/** Relative luminance of the first #RRGGBB in the fill (gradients use their first stop). */
const luminance = (fill: string) => {
  const hex = fill.match(/#([0-9a-f]{6})/i)?.[1];
  if (!hex) return 1;
  const [r, g, b] = [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const swatch = (fill: string): ColourSwatch => ({ fill, light: luminance(fill) > 0.8, known: true });

/** Display swatch for a stored colour name. Unknown or empty names get a neutral patterned fill (known = false). */
export function colourSwatch(name: string | null | undefined): ColourSwatch {
  const key = String(name ?? "").toLowerCase().replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
  if (!key) return { fill: NEUTRAL, light: true, known: false };
  if (PHRASES[key]) return swatch(PHRASES[key]);
  const words = key.split(" ");
  for (let at = words.length - 1; at >= 0; at -= 1) {
    if (WORDS[words[at]]) return swatch(WORDS[words[at]]);
  }
  return { fill: NEUTRAL, light: true, known: false };
}
