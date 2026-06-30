/** Typography tokens — Figma: Lora (display), Inter (body) */
export const typography = {
  fontFamily: {
    display: "var(--font-lora), Georgia, serif",
    body: "var(--font-inter), system-ui, sans-serif",
  },
  displayMd: {
    fontSize: "24px",
    lineHeight: "30px",
    fontWeight: 600,
  },
  displaySm: {
    fontSize: "20px",
    lineHeight: "28px",
    fontWeight: 600,
  },
  bodyMd: {
    fontSize: "15px",
    lineHeight: "24px",
  },
  bodySm: {
    fontSize: "13px",
    lineHeight: "16px",
  },
} as const;
