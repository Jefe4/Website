// Liquid design: its stylesheet, served as a plain file from public/liquid/ (built by scripts/liquid-surfaces.mjs).
// It loads only when Liquid is on (inline script in components/RootShell.tsx, or the switch),
// so Classic visitors never download it.
export const LIQUID_SHEETS = ['/liquid/liquid.css'] as const;
