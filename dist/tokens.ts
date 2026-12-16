/* Generated from tokens/*.json by scripts/build.mjs — do not edit by hand.
 * @ixaya/manager-design-tokens 0.1.0 · MIT · git+https://github.com/Ixaya/manager-design-tokens.git
 * Source: tokens/*.json. Run `npm run build` after editing them. */

export const variables = {
  light: {
    "--color-paper": "#fcfbf8",
    "--color-paper-sunken": "#f3f1ec",
    "--color-ink": "#11161b",
    "--color-ink-soft": "#4c5560",
    "--color-line": "#d6d2ca",
    "--color-line-strong": "#8f8a80",
    "--color-accent": "#0e4a67",
    "--color-accent-strong": "#093449",
    "--color-code-surface": "#f3f1ec",
    "--color-code-ink": "#11161b",
    "--color-danger": "#9c3323",
    "--color-danger-surface": "#f4ebe7",
    "--font-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
    "--font-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace",
    "--text-sm": "clamp(0.85rem, 0.83rem + 0.1vw, 0.9rem)",
    "--text-base": "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)",
    "--text-lg": "clamp(1.15rem, 1.09rem + 0.3vw, 1.3rem)",
    "--text-xl": "clamp(1.4rem, 1.28rem + 0.6vw, 1.75rem)",
    "--text-2xl": "clamp(1.75rem, 1.5rem + 1.2vw, 2.35rem)",
    "--text-3xl": "clamp(2.1rem, 1.65rem + 2.2vw, 3.1rem)",
    "--leading-tight": "1.2",
    "--leading-body": "1.65",
    "--tracking-tight": "-0.02em",
    "--tracking-snug": "-0.01em",
    "--weight-regular": "400",
    "--weight-semibold": "600",
    "--weight-strong": "650",
    "--space-1": "0.25rem",
    "--space-2": "0.5rem",
    "--space-3": "0.75rem",
    "--space-4": "1rem",
    "--space-5": "1.5rem",
    "--space-6": "2rem",
    "--space-7": "3rem",
    "--space-8": "4rem",
    "--radius": "0.375rem",
    "--shadow-1": "0 1px 2px rgb(17 22 27 / 8%)",
    "--shadow-2": "0 4px 12px rgb(17 22 27 / 10%)",
    "--shadow-3": "0 12px 32px rgb(17 22 27 / 14%)",
    "--motion-duration-fast": "120ms",
    "--motion-duration-base": "180ms",
    "--motion-duration-slow": "240ms",
    "--motion-easing-standard": "cubic-bezier(0.2, 0, 0, 1)",
    "--motion-easing-exit": "cubic-bezier(0.4, 0, 1, 1)",
    "--breakpoint-md": "48rem",
    "--breakpoint-lg": "64rem",
    "--measure": "68ch",
    "--shell": "74rem",
    "--diagram": "420px",
    "--border": "1px solid var(--color-line)",
    "--border-control": "1px solid var(--color-line-strong)",
    "--focus-ring": "2px solid var(--color-accent)",
    "--focus-ring-offset": "2px",
  },
  dark: {
    "--color-paper": "#11161b",
    "--color-paper-sunken": "#0a0e12",
    "--color-ink": "#f2f0ea",
    "--color-ink-soft": "#8f9aa3",
    "--color-line": "#2a323a",
    "--color-line-strong": "#6a747c",
    "--color-accent": "#4a94b3",
    "--color-accent-strong": "#7cc0d8",
    "--color-code-surface": "#0a0e12",
    "--color-code-ink": "#f2f0ea",
    "--color-danger": "#e58a7b",
    "--color-danger-surface": "#33292a",
    "--font-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
    "--font-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace",
    "--text-sm": "clamp(0.85rem, 0.83rem + 0.1vw, 0.9rem)",
    "--text-base": "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)",
    "--text-lg": "clamp(1.15rem, 1.09rem + 0.3vw, 1.3rem)",
    "--text-xl": "clamp(1.4rem, 1.28rem + 0.6vw, 1.75rem)",
    "--text-2xl": "clamp(1.75rem, 1.5rem + 1.2vw, 2.35rem)",
    "--text-3xl": "clamp(2.1rem, 1.65rem + 2.2vw, 3.1rem)",
    "--leading-tight": "1.2",
    "--leading-body": "1.65",
    "--tracking-tight": "-0.02em",
    "--tracking-snug": "-0.01em",
    "--weight-regular": "400",
    "--weight-semibold": "600",
    "--weight-strong": "650",
    "--space-1": "0.25rem",
    "--space-2": "0.5rem",
    "--space-3": "0.75rem",
    "--space-4": "1rem",
    "--space-5": "1.5rem",
    "--space-6": "2rem",
    "--space-7": "3rem",
    "--space-8": "4rem",
    "--radius": "0.375rem",
    "--shadow-1": "0 1px 2px rgb(0 0 0 / 45%)",
    "--shadow-2": "0 6px 16px rgb(0 0 0 / 55%)",
    "--shadow-3": "0 16px 40px rgb(0 0 0 / 65%)",
    "--motion-duration-fast": "120ms",
    "--motion-duration-base": "180ms",
    "--motion-duration-slow": "240ms",
    "--motion-easing-standard": "cubic-bezier(0.2, 0, 0, 1)",
    "--motion-easing-exit": "cubic-bezier(0.4, 0, 1, 1)",
    "--breakpoint-md": "48rem",
    "--breakpoint-lg": "64rem",
    "--measure": "68ch",
    "--shell": "74rem",
    "--diagram": "420px",
    "--border": "1px solid var(--color-line)",
    "--border-control": "1px solid var(--color-line-strong)",
    "--focus-ring": "2px solid var(--color-accent)",
    "--focus-ring-offset": "2px",
  },
} as const;

export const light = {
color: {
  paper: "#fcfbf8",
  "paper-sunken": "#f3f1ec",
  ink: "#11161b",
  "ink-soft": "#4c5560",
  line: "#d6d2ca",
  "line-strong": "#8f8a80",
  accent: "#0e4a67",
  "accent-strong": "#093449",
  "code-surface": "#f3f1ec",
  "code-ink": "#11161b",
  danger: "#9c3323",
  "danger-surface": "#f4ebe7",
},
font: {
  sans: "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace",
},
text: {
  sm: "clamp(0.85rem, 0.83rem + 0.1vw, 0.9rem)",
  base: "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)",
  lg: "clamp(1.15rem, 1.09rem + 0.3vw, 1.3rem)",
  xl: "clamp(1.4rem, 1.28rem + 0.6vw, 1.75rem)",
  "2xl": "clamp(1.75rem, 1.5rem + 1.2vw, 2.35rem)",
  "3xl": "clamp(2.1rem, 1.65rem + 2.2vw, 3.1rem)",
},
leading: {
  tight: "1.2",
  body: "1.65",
},
tracking: {
  tight: "-0.02em",
  snug: "-0.01em",
},
weight: {
  regular: "400",
  semibold: "600",
  strong: "650",
},
space: {
  "1": "0.25rem",
  "2": "0.5rem",
  "3": "0.75rem",
  "4": "1rem",
  "5": "1.5rem",
  "6": "2rem",
  "7": "3rem",
  "8": "4rem",
},
radius: {
  default: "0.375rem",
},
shadow: {
  "1": "0 1px 2px rgb(17 22 27 / 8%)",
  "2": "0 4px 12px rgb(17 22 27 / 10%)",
  "3": "0 12px 32px rgb(17 22 27 / 14%)",
},
motion: {
  "duration-fast": "120ms",
  "duration-base": "180ms",
  "duration-slow": "240ms",
  "easing-standard": "cubic-bezier(0.2, 0, 0, 1)",
  "easing-exit": "cubic-bezier(0.4, 0, 1, 1)",
},
breakpoint: {
  md: "48rem",
  lg: "64rem",
},
layout: {
  measure: "68ch",
  shell: "74rem",
  diagram: "420px",
},
border: {
  default: "1px solid var(--color-line)",
  control: "1px solid var(--color-line-strong)",
},
focus: {
  ring: "2px solid var(--color-accent)",
  "ring-offset": "2px",
},
} as const;

export const dark = {
color: {
  paper: "#11161b",
  "paper-sunken": "#0a0e12",
  ink: "#f2f0ea",
  "ink-soft": "#8f9aa3",
  line: "#2a323a",
  "line-strong": "#6a747c",
  accent: "#4a94b3",
  "accent-strong": "#7cc0d8",
  "code-surface": "#0a0e12",
  "code-ink": "#f2f0ea",
  danger: "#e58a7b",
  "danger-surface": "#33292a",
},
font: {
  sans: "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace",
},
text: {
  sm: "clamp(0.85rem, 0.83rem + 0.1vw, 0.9rem)",
  base: "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)",
  lg: "clamp(1.15rem, 1.09rem + 0.3vw, 1.3rem)",
  xl: "clamp(1.4rem, 1.28rem + 0.6vw, 1.75rem)",
  "2xl": "clamp(1.75rem, 1.5rem + 1.2vw, 2.35rem)",
  "3xl": "clamp(2.1rem, 1.65rem + 2.2vw, 3.1rem)",
},
leading: {
  tight: "1.2",
  body: "1.65",
},
tracking: {
  tight: "-0.02em",
  snug: "-0.01em",
},
weight: {
  regular: "400",
  semibold: "600",
  strong: "650",
},
space: {
  "1": "0.25rem",
  "2": "0.5rem",
  "3": "0.75rem",
  "4": "1rem",
  "5": "1.5rem",
  "6": "2rem",
  "7": "3rem",
  "8": "4rem",
},
radius: {
  default: "0.375rem",
},
shadow: {
  "1": "0 1px 2px rgb(0 0 0 / 45%)",
  "2": "0 6px 16px rgb(0 0 0 / 55%)",
  "3": "0 16px 40px rgb(0 0 0 / 65%)",
},
motion: {
  "duration-fast": "120ms",
  "duration-base": "180ms",
  "duration-slow": "240ms",
  "easing-standard": "cubic-bezier(0.2, 0, 0, 1)",
  "easing-exit": "cubic-bezier(0.4, 0, 1, 1)",
},
breakpoint: {
  md: "48rem",
  lg: "64rem",
},
layout: {
  measure: "68ch",
  shell: "74rem",
  diagram: "420px",
},
border: {
  default: "1px solid var(--color-line)",
  control: "1px solid var(--color-line-strong)",
},
focus: {
  ring: "2px solid var(--color-accent)",
  "ring-offset": "2px",
},
} as const;

export const themes = { light, dark } as const;

export const variableNames = Object.keys(variables.light);

/**
 * Every custom property for one theme, ready to be written on a style
 * attribute or injected into a stylesheet.
 */
export function cssVariables(theme: ThemeName = "light") {
  if (!Object.hasOwn(variables, theme)) {
    throw new TypeError(`unknown theme "${theme}": expected "light" or "dark"`);
  }
  return { ...variables[theme] };
}

export type ThemeName = 'light' | 'dark';
export type Tokens = typeof light;
export type GroupName = keyof Tokens;
export type TokenName = { [G in GroupName]: keyof Tokens[G] }[GroupName];
export type VariableName = keyof typeof variables.light;
