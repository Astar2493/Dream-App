// styles/theme.ts
// Thème doux & onirique — pastels, flou, rêverie

export const colors = {
  // Fonds
  background: "#F5F0F9",       // lavande très clair
  surface: "#FFFFFF",
  surfaceAlt: "#EDE8F5",       // mauve très pâle
  surfaceGlass: "rgba(255,255,255,0.75)",

  // Accents
  primary: "#A78BCA",          // violet doux
  primaryLight: "#C8B4E8",
  primaryDark: "#7C5FA0",
  secondary: "#9EC4C4",        // turquoise poudré
  secondaryLight: "#C5E0E0",
  accent: "#E8A0B4",           // rose pâle
  accentLight: "#F5CCDB",

  // Textes
  textPrimary: "#3D2B5C",      // violet profond lisible
  textSecondary: "#7B6899",    // violet moyen
  textMuted: "#B0A0C6",        // violet très clair
  textOnPrimary: "#FFFFFF",

  // États
  error: "#E07090",
  errorLight: "#FAD5E0",
  success: "#7BBFA0",
  successLight: "#C8EAD8",
  warning: "#D4A96A",
  warningLight: "#FAE9C8",

  // Bordures
  border: "rgba(167,139,202,0.25)",
  borderFocus: "rgba(167,139,202,0.65)",
  divider: "rgba(167,139,202,0.15)",
};

export const typography = {
  // Tailles
  xs: 11,
  sm: 13,
  base: 15,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,

  // Graisses
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,

  // Hauteurs de ligne
  tight: 1.3,
  normal: 1.6,
  relaxed: 1.8,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 999,
};

export const shadow = {
  // Ombre douce (iOS + Android)
  soft: {
    shadowColor: "#A78BCA",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 3,
  },
  medium: {
    shadowColor: "#7C5FA0",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 6,
  },
};
