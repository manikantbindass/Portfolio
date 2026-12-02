export const oliveTypography = [
  { id: "playfair", heading: "Playfair Display", body: "Manrope" },
  { id: "cormorant", heading: "Cormorant Garamond", body: "DM Sans" },
  { id: "dm-serif", heading: "DM Serif Display", body: "Plus Jakarta Sans" },
  { id: "bodoni", heading: "Bodoni Moda", body: "Inter" },
  { id: "sora", heading: "Sora", body: "Manrope" },
] as const;

export type OliveTypography = (typeof oliveTypography)[number]["id"];
export const oliveTypographyKey = "portfolio-olive-typography";
export const defaultOliveTypography = oliveTypography[0].id;
