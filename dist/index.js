/*
 * @ixaya/manager-design-tokens — generated from tokens/tokens.json. Do not edit by hand.
 */
export const tokens = {
  "meta": {
    "name": "@ixaya/manager-design-tokens",
    "version": "0.1.0",
    "prefix": "mgr",
    "modes": [
      "light",
      "dark"
    ],
    "defaultMode": "light",
    "inherits": "Ixaya Manager — site/src/styles/tokens.css (paper #fcfbf8, ink #11161b, accent #0e4a67, hairline rules, 6 px radius). The application surface adds the semantic roles the documentation site never needed and a dark mode derived from the same hues."
  },
  "color": {
    "light": {
      "surface": {
        "base": "#fcfbf8",
        "sunken": "#f3f1ec",
        "raised": "#ffffff",
        "hover": "#f0ede6",
        "selected": "#e6eef2",
        "overlay": "rgba(9, 14, 18, 0.56)"
      },
      "text": {
        "primary": "#11161b",
        "secondary": "#4c5560",
        "tertiary": "#5c6874",
        "disabled": "#959ca3",
        "on-accent": "#ffffff",
        "on-solid": "#ffffff"
      },
      "border": {
        "subtle": "#d6d2ca",
        "control": "#7d838a",
        "strong": "#8f8a80",
        "focus": "#0e4a67"
      },
      "accent": {
        "base": "#0e4a67",
        "hover": "#0b3c54",
        "active": "#093449",
        "subtle": "#e6eef2",
        "on-subtle": "#093449"
      },
      "status": {
        "success": {
          "ink": "#15603d",
          "surface": "#e9f4ee",
          "border": "#a5c9b7",
          "solid": "#15603d"
        },
        "warning": {
          "ink": "#7a4a00",
          "surface": "#fdf3e2",
          "border": "#dcc39a",
          "solid": "#7a4a00"
        },
        "danger": {
          "ink": "#9c2118",
          "surface": "#fbeceb",
          "border": "#dfb3ae",
          "solid": "#9c2118",
          "solid-hover": "#821b13",
          "solid-active": "#6b150f"
        },
        "info": {
          "ink": "#0e4a67",
          "surface": "#e6eef2",
          "border": "#a9c2cf",
          "solid": "#0e4a67"
        }
      }
    },
    "dark": {
      "surface": {
        "base": "#0e1216",
        "sunken": "#090c0f",
        "raised": "#171d24",
        "hover": "#1c232b",
        "selected": "#16262f",
        "overlay": "rgba(2, 4, 6, 0.68)"
      },
      "text": {
        "primary": "#eef1f4",
        "secondary": "#b9c2cb",
        "tertiary": "#939da7",
        "disabled": "#636d77",
        "on-accent": "#06131a",
        "on-solid": "#06131a"
      },
      "border": {
        "subtle": "#2a333c",
        "control": "#6f7d8a",
        "strong": "#6f7d8a",
        "focus": "#6fb8dd"
      },
      "accent": {
        "base": "#6fb8dd",
        "hover": "#8cc8e6",
        "active": "#a6d4ec",
        "subtle": "#14262f",
        "on-subtle": "#bfe0f2"
      },
      "status": {
        "success": {
          "ink": "#6fd3a0",
          "surface": "#0f2419",
          "border": "#2c5642",
          "solid": "#6fd3a0"
        },
        "warning": {
          "ink": "#e3b062",
          "surface": "#241c0c",
          "border": "#5c4a22",
          "solid": "#e3b062"
        },
        "danger": {
          "ink": "#f0968c",
          "surface": "#241413",
          "border": "#66302b",
          "solid": "#f0968c",
          "solid-hover": "#f6b3ab",
          "solid-active": "#f9c9c3"
        },
        "info": {
          "ink": "#7cc4e4",
          "surface": "#10262e",
          "border": "#2b525f",
          "solid": "#7cc4e4"
        }
      }
    }
  },
  "catalog": {
    "light": {
      "content": {
        "ink": "#006367",
        "field": "#daf8f9"
      },
      "identity": {
        "ink": "#364f8c",
        "field": "#e7f1ff"
      },
      "security": {
        "ink": "#773865",
        "field": "#ffe9f8"
      },
      "operations": {
        "ink": "#565615",
        "field": "#f2f3e0"
      },
      "platform": {
        "ink": "#4f5357",
        "field": "#f0f1f3"
      }
    },
    "dark": {
      "content": {
        "ink": "#5ed2d6",
        "field": "#092323"
      },
      "identity": {
        "ink": "#9dbdff",
        "field": "#171e2d"
      },
      "security": {
        "ink": "#eca3d3",
        "field": "#281823"
      },
      "operations": {
        "ink": "#c1c382",
        "field": "#1f1f11"
      },
      "platform": {
        "ink": "#babec3",
        "field": "#1a1f24"
      }
    }
  },
  "typography": {
    "family": {
      "sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
      "mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace"
    },
    "size": {
      "xs": "0.75rem",
      "sm": "0.8125rem",
      "md": "0.875rem",
      "lg": "1rem",
      "xl": "1.1875rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem"
    },
    "weight": {
      "regular": "400",
      "medium": "500",
      "semibold": "600"
    },
    "line": {
      "tight": "1.25",
      "snug": "1.4",
      "normal": "1.5",
      "relaxed": "1.65"
    },
    "tracking": {
      "tight": "-0.011em",
      "normal": "0",
      "wide": "0.02em"
    }
  },
  "space": {
    "0": "0px",
    "1": "1px",
    "2": "2px",
    "4": "4px",
    "6": "6px",
    "8": "8px",
    "12": "12px",
    "16": "16px",
    "20": "20px",
    "24": "24px",
    "32": "32px",
    "40": "40px",
    "48": "48px",
    "64": "64px"
  },
  "radius": {
    "none": "0",
    "sm": "3px",
    "md": "6px",
    "lg": "10px",
    "pill": "999px"
  },
  "shadow": {
    "light": {
      "xs": "0 1px 2px rgba(17, 22, 27, 0.06)",
      "sm": "0 2px 6px rgba(17, 22, 27, 0.08)",
      "md": "0 10px 28px -10px rgba(17, 22, 27, 0.22)",
      "lg": "0 28px 56px -20px rgba(17, 22, 27, 0.28)"
    },
    "dark": {
      "xs": "0 1px 2px rgba(0, 0, 0, 0.5)",
      "sm": "0 2px 8px rgba(0, 0, 0, 0.55)",
      "md": "0 12px 32px -12px rgba(0, 0, 0, 0.72)",
      "lg": "0 32px 64px -24px rgba(0, 0, 0, 0.82)"
    }
  },
  "motion": {
    "duration": {
      "instant": "1ms",
      "fast": "90ms",
      "base": "140ms",
      "slow": "220ms",
      "spin": "760ms"
    },
    "easing": {
      "standard": "cubic-bezier(0.2, 0, 0, 1)",
      "enter": "cubic-bezier(0.2, 0, 0, 1)",
      "exit": "cubic-bezier(0.4, 0, 1, 1)"
    }
  },
  "breakpoint": {
    "sm": "480px",
    "md": "768px",
    "lg": "1024px",
    "xl": "1280px",
    "2xl": "1440px"
  },
  "size": {
    "control": {
      "sm": "26px",
      "md": "32px",
      "lg": "40px"
    },
    "icon": {
      "sm": "14px",
      "md": "16px",
      "lg": "20px"
    },
    "border": "1px",
    "focus-ring": "2px",
    "focus-offset": "2px",
    "row": "42px",
    "row-compact": "34px",
    "badge": "20px",
    "sidebar": "264px",
    "drawer": "420px",
    "drawer-sm": "320px",
    "drawer-lg": "560px",
    "modal-sm": "400px",
    "modal-md": "560px",
    "modal-lg": "760px",
    "measure": "68ch",
    "container": "1440px"
  },
  "z": {
    "base": "0",
    "sticky": "10",
    "dropdown": "100",
    "overlay": "1000",
    "modal": "1010",
    "toast": "1100"
  },
  "contrast": [
    {
      "fg": "text.primary",
      "bg": "surface.base",
      "min": 4.5,
      "note": "body copy and table cells"
    },
    {
      "fg": "text.primary",
      "bg": "surface.sunken",
      "min": 4.5,
      "note": "table header, page gutter"
    },
    {
      "fg": "text.primary",
      "bg": "surface.raised",
      "min": 4.5,
      "note": "card and modal body"
    },
    {
      "fg": "text.primary",
      "bg": "surface.selected",
      "min": 4.5,
      "note": "selected table row"
    },
    {
      "fg": "text.primary",
      "bg": "surface.hover",
      "min": 4.5,
      "note": "hovered row"
    },
    {
      "fg": "text.secondary",
      "bg": "surface.base",
      "min": 4.5,
      "note": "labels, hints"
    },
    {
      "fg": "text.secondary",
      "bg": "surface.sunken",
      "min": 4.5
    },
    {
      "fg": "text.secondary",
      "bg": "surface.raised",
      "min": 4.5
    },
    {
      "fg": "text.tertiary",
      "bg": "surface.base",
      "min": 4.5,
      "note": "placeholder and meta: placeholders are text, so AA applies"
    },
    {
      "fg": "text.tertiary",
      "bg": "surface.sunken",
      "min": 4.5
    },
    {
      "fg": "accent.base",
      "bg": "surface.base",
      "min": 4.5,
      "note": "links and text in accent"
    },
    {
      "fg": "accent.base",
      "bg": "surface.sunken",
      "min": 4.5
    },
    {
      "fg": "accent.base",
      "bg": "surface.raised",
      "min": 4.5
    },
    {
      "fg": "accent.on-subtle",
      "bg": "accent.subtle",
      "min": 4.5,
      "note": "text on tinted accent surface"
    },
    {
      "fg": "text.on-accent",
      "bg": "accent.base",
      "min": 4.5,
      "note": "primary button label"
    },
    {
      "fg": "text.on-accent",
      "bg": "accent.hover",
      "min": 4.5
    },
    {
      "fg": "text.on-accent",
      "bg": "accent.active",
      "min": 4.5
    },
    {
      "fg": "text.on-solid",
      "bg": "status.danger.solid",
      "min": 4.5,
      "note": "destructive button label"
    },
    {
      "fg": "text.on-solid",
      "bg": "status.danger.solid-hover",
      "min": 4.5
    },
    {
      "fg": "text.on-solid",
      "bg": "status.danger.solid-active",
      "min": 4.5
    },
    {
      "fg": "status.success.ink",
      "bg": "status.success.surface",
      "min": 4.5
    },
    {
      "fg": "status.warning.ink",
      "bg": "status.warning.surface",
      "min": 4.5
    },
    {
      "fg": "status.danger.ink",
      "bg": "status.danger.surface",
      "min": 4.5
    },
    {
      "fg": "status.info.ink",
      "bg": "status.info.surface",
      "min": 4.5
    },
    {
      "fg": "border.control",
      "bg": "surface.base",
      "min": 3,
      "note": "WCAG 1.4.11: the boundary of an input is what makes it visible"
    },
    {
      "fg": "border.control",
      "bg": "surface.raised",
      "min": 3
    },
    {
      "fg": "border.strong",
      "bg": "surface.base",
      "min": 3,
      "note": "table rules carry the structure of the data"
    },
    {
      "fg": "accent.base",
      "bg": "surface.base",
      "min": 3,
      "note": "focus ring, same value as the link colour"
    },
    {
      "fg": "status.danger.ink",
      "bg": "surface.base",
      "min": 3,
      "note": "invalid field outline: the meaningful colour, not the soft tint. status.*.border is a decorative hairline inside a tinted surface and is deliberately not gated — it is never the only signal."
    },
    {
      "fg": "catalog.content.ink",
      "bg": "catalog.content.field",
      "min": 4.5,
      "note": "chip initials are text: the glyph and the two letters sit on the category's own field (catalog-tokens: five categories, content/identity/security/operations/platform)"
    },
    {
      "fg": "catalog.identity.ink",
      "bg": "catalog.identity.field",
      "min": 4.5
    },
    {
      "fg": "catalog.security.ink",
      "bg": "catalog.security.field",
      "min": 4.5
    },
    {
      "fg": "catalog.operations.ink",
      "bg": "catalog.operations.field",
      "min": 4.5
    },
    {
      "fg": "catalog.platform.ink",
      "bg": "catalog.platform.field",
      "min": 4.5
    },
    {
      "fg": "catalog.content.ink",
      "bg": "surface.base",
      "min": 4.5,
      "note": "the same gliph with no chip around it: the `bare` size paints the ink on the page"
    },
    {
      "fg": "catalog.identity.ink",
      "bg": "surface.base",
      "min": 4.5
    },
    {
      "fg": "catalog.security.ink",
      "bg": "surface.base",
      "min": 4.5
    },
    {
      "fg": "catalog.operations.ink",
      "bg": "surface.base",
      "min": 4.5
    },
    {
      "fg": "catalog.platform.ink",
      "bg": "surface.base",
      "min": 4.5
    }
  ]
};

export const modes = ["light","dark"];

const variableSets = {
  "light": {
    "--mgr-font-family-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
    "--mgr-font-family-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace",
    "--mgr-font-size-xs": "0.75rem",
    "--mgr-font-size-sm": "0.8125rem",
    "--mgr-font-size-md": "0.875rem",
    "--mgr-font-size-lg": "1rem",
    "--mgr-font-size-xl": "1.1875rem",
    "--mgr-font-size-2xl": "1.5rem",
    "--mgr-font-size-3xl": "1.875rem",
    "--mgr-font-weight-regular": "400",
    "--mgr-font-weight-medium": "500",
    "--mgr-font-weight-semibold": "600",
    "--mgr-line-height-tight": "1.25",
    "--mgr-line-height-snug": "1.4",
    "--mgr-line-height-normal": "1.5",
    "--mgr-line-height-relaxed": "1.65",
    "--mgr-tracking-tight": "-0.011em",
    "--mgr-tracking-normal": "0",
    "--mgr-tracking-wide": "0.02em",
    "--mgr-duration-instant": "1ms",
    "--mgr-duration-fast": "90ms",
    "--mgr-duration-base": "140ms",
    "--mgr-duration-slow": "220ms",
    "--mgr-duration-spin": "760ms",
    "--mgr-easing-standard": "cubic-bezier(0.2, 0, 0, 1)",
    "--mgr-easing-enter": "cubic-bezier(0.2, 0, 0, 1)",
    "--mgr-easing-exit": "cubic-bezier(0.4, 0, 1, 1)",
    "--mgr-space-0": "0px",
    "--mgr-space-1": "1px",
    "--mgr-space-2": "2px",
    "--mgr-space-4": "4px",
    "--mgr-space-6": "6px",
    "--mgr-space-8": "8px",
    "--mgr-space-12": "12px",
    "--mgr-space-16": "16px",
    "--mgr-space-20": "20px",
    "--mgr-space-24": "24px",
    "--mgr-space-32": "32px",
    "--mgr-space-40": "40px",
    "--mgr-space-48": "48px",
    "--mgr-space-64": "64px",
    "--mgr-radius-none": "0",
    "--mgr-radius-sm": "3px",
    "--mgr-radius-md": "6px",
    "--mgr-radius-lg": "10px",
    "--mgr-radius-pill": "999px",
    "--mgr-breakpoint-sm": "480px",
    "--mgr-breakpoint-md": "768px",
    "--mgr-breakpoint-lg": "1024px",
    "--mgr-breakpoint-xl": "1280px",
    "--mgr-breakpoint-2xl": "1440px",
    "--mgr-size-control-sm": "26px",
    "--mgr-size-control-md": "32px",
    "--mgr-size-control-lg": "40px",
    "--mgr-size-icon-sm": "14px",
    "--mgr-size-icon-md": "16px",
    "--mgr-size-icon-lg": "20px",
    "--mgr-size-border": "1px",
    "--mgr-size-focus-ring": "2px",
    "--mgr-size-focus-offset": "2px",
    "--mgr-size-row": "42px",
    "--mgr-size-row-compact": "34px",
    "--mgr-size-badge": "20px",
    "--mgr-size-sidebar": "264px",
    "--mgr-size-drawer": "420px",
    "--mgr-size-drawer-sm": "320px",
    "--mgr-size-drawer-lg": "560px",
    "--mgr-size-modal-sm": "400px",
    "--mgr-size-modal-md": "560px",
    "--mgr-size-modal-lg": "760px",
    "--mgr-size-measure": "68ch",
    "--mgr-size-container": "1440px",
    "--mgr-z-base": "0",
    "--mgr-z-sticky": "10",
    "--mgr-z-dropdown": "100",
    "--mgr-z-overlay": "1000",
    "--mgr-z-modal": "1010",
    "--mgr-z-toast": "1100",
    "--mgr-color-surface-base": "#fcfbf8",
    "--mgr-color-surface-sunken": "#f3f1ec",
    "--mgr-color-surface-raised": "#ffffff",
    "--mgr-color-surface-hover": "#f0ede6",
    "--mgr-color-surface-selected": "#e6eef2",
    "--mgr-color-surface-overlay": "rgba(9, 14, 18, 0.56)",
    "--mgr-color-text-primary": "#11161b",
    "--mgr-color-text-secondary": "#4c5560",
    "--mgr-color-text-tertiary": "#5c6874",
    "--mgr-color-text-disabled": "#959ca3",
    "--mgr-color-text-on-accent": "#ffffff",
    "--mgr-color-text-on-solid": "#ffffff",
    "--mgr-color-border-subtle": "#d6d2ca",
    "--mgr-color-border-control": "#7d838a",
    "--mgr-color-border-strong": "#8f8a80",
    "--mgr-color-border-focus": "#0e4a67",
    "--mgr-color-accent-base": "#0e4a67",
    "--mgr-color-accent-hover": "#0b3c54",
    "--mgr-color-accent-active": "#093449",
    "--mgr-color-accent-subtle": "#e6eef2",
    "--mgr-color-accent-on-subtle": "#093449",
    "--mgr-color-status-success-ink": "#15603d",
    "--mgr-color-status-success-surface": "#e9f4ee",
    "--mgr-color-status-success-border": "#a5c9b7",
    "--mgr-color-status-success-solid": "#15603d",
    "--mgr-color-status-warning-ink": "#7a4a00",
    "--mgr-color-status-warning-surface": "#fdf3e2",
    "--mgr-color-status-warning-border": "#dcc39a",
    "--mgr-color-status-warning-solid": "#7a4a00",
    "--mgr-color-status-danger-ink": "#9c2118",
    "--mgr-color-status-danger-surface": "#fbeceb",
    "--mgr-color-status-danger-border": "#dfb3ae",
    "--mgr-color-status-danger-solid": "#9c2118",
    "--mgr-color-status-danger-solid-hover": "#821b13",
    "--mgr-color-status-danger-solid-active": "#6b150f",
    "--mgr-color-status-info-ink": "#0e4a67",
    "--mgr-color-status-info-surface": "#e6eef2",
    "--mgr-color-status-info-border": "#a9c2cf",
    "--mgr-color-status-info-solid": "#0e4a67",
    "--mgr-catalog-content-ink": "#006367",
    "--mgr-catalog-content-field": "#daf8f9",
    "--mgr-catalog-identity-ink": "#364f8c",
    "--mgr-catalog-identity-field": "#e7f1ff",
    "--mgr-catalog-security-ink": "#773865",
    "--mgr-catalog-security-field": "#ffe9f8",
    "--mgr-catalog-operations-ink": "#565615",
    "--mgr-catalog-operations-field": "#f2f3e0",
    "--mgr-catalog-platform-ink": "#4f5357",
    "--mgr-catalog-platform-field": "#f0f1f3",
    "--mgr-shadow-xs": "0 1px 2px rgba(17, 22, 27, 0.06)",
    "--mgr-shadow-sm": "0 2px 6px rgba(17, 22, 27, 0.08)",
    "--mgr-shadow-md": "0 10px 28px -10px rgba(17, 22, 27, 0.22)",
    "--mgr-shadow-lg": "0 28px 56px -20px rgba(17, 22, 27, 0.28)"
  },
  "dark": {
    "--mgr-font-family-sans": "ui-sans-serif, system-ui, -apple-system, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif",
    "--mgr-font-family-mono": "ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace",
    "--mgr-font-size-xs": "0.75rem",
    "--mgr-font-size-sm": "0.8125rem",
    "--mgr-font-size-md": "0.875rem",
    "--mgr-font-size-lg": "1rem",
    "--mgr-font-size-xl": "1.1875rem",
    "--mgr-font-size-2xl": "1.5rem",
    "--mgr-font-size-3xl": "1.875rem",
    "--mgr-font-weight-regular": "400",
    "--mgr-font-weight-medium": "500",
    "--mgr-font-weight-semibold": "600",
    "--mgr-line-height-tight": "1.25",
    "--mgr-line-height-snug": "1.4",
    "--mgr-line-height-normal": "1.5",
    "--mgr-line-height-relaxed": "1.65",
    "--mgr-tracking-tight": "-0.011em",
    "--mgr-tracking-normal": "0",
    "--mgr-tracking-wide": "0.02em",
    "--mgr-duration-instant": "1ms",
    "--mgr-duration-fast": "90ms",
    "--mgr-duration-base": "140ms",
    "--mgr-duration-slow": "220ms",
    "--mgr-duration-spin": "760ms",
    "--mgr-easing-standard": "cubic-bezier(0.2, 0, 0, 1)",
    "--mgr-easing-enter": "cubic-bezier(0.2, 0, 0, 1)",
    "--mgr-easing-exit": "cubic-bezier(0.4, 0, 1, 1)",
    "--mgr-space-0": "0px",
    "--mgr-space-1": "1px",
    "--mgr-space-2": "2px",
    "--mgr-space-4": "4px",
    "--mgr-space-6": "6px",
    "--mgr-space-8": "8px",
    "--mgr-space-12": "12px",
    "--mgr-space-16": "16px",
    "--mgr-space-20": "20px",
    "--mgr-space-24": "24px",
    "--mgr-space-32": "32px",
    "--mgr-space-40": "40px",
    "--mgr-space-48": "48px",
    "--mgr-space-64": "64px",
    "--mgr-radius-none": "0",
    "--mgr-radius-sm": "3px",
    "--mgr-radius-md": "6px",
    "--mgr-radius-lg": "10px",
    "--mgr-radius-pill": "999px",
    "--mgr-breakpoint-sm": "480px",
    "--mgr-breakpoint-md": "768px",
    "--mgr-breakpoint-lg": "1024px",
    "--mgr-breakpoint-xl": "1280px",
    "--mgr-breakpoint-2xl": "1440px",
    "--mgr-size-control-sm": "26px",
    "--mgr-size-control-md": "32px",
    "--mgr-size-control-lg": "40px",
    "--mgr-size-icon-sm": "14px",
    "--mgr-size-icon-md": "16px",
    "--mgr-size-icon-lg": "20px",
    "--mgr-size-border": "1px",
    "--mgr-size-focus-ring": "2px",
    "--mgr-size-focus-offset": "2px",
    "--mgr-size-row": "42px",
    "--mgr-size-row-compact": "34px",
    "--mgr-size-badge": "20px",
    "--mgr-size-sidebar": "264px",
    "--mgr-size-drawer": "420px",
    "--mgr-size-drawer-sm": "320px",
    "--mgr-size-drawer-lg": "560px",
    "--mgr-size-modal-sm": "400px",
    "--mgr-size-modal-md": "560px",
    "--mgr-size-modal-lg": "760px",
    "--mgr-size-measure": "68ch",
    "--mgr-size-container": "1440px",
    "--mgr-z-base": "0",
    "--mgr-z-sticky": "10",
    "--mgr-z-dropdown": "100",
    "--mgr-z-overlay": "1000",
    "--mgr-z-modal": "1010",
    "--mgr-z-toast": "1100",
    "--mgr-color-surface-base": "#0e1216",
    "--mgr-color-surface-sunken": "#090c0f",
    "--mgr-color-surface-raised": "#171d24",
    "--mgr-color-surface-hover": "#1c232b",
    "--mgr-color-surface-selected": "#16262f",
    "--mgr-color-surface-overlay": "rgba(2, 4, 6, 0.68)",
    "--mgr-color-text-primary": "#eef1f4",
    "--mgr-color-text-secondary": "#b9c2cb",
    "--mgr-color-text-tertiary": "#939da7",
    "--mgr-color-text-disabled": "#636d77",
    "--mgr-color-text-on-accent": "#06131a",
    "--mgr-color-text-on-solid": "#06131a",
    "--mgr-color-border-subtle": "#2a333c",
    "--mgr-color-border-control": "#6f7d8a",
    "--mgr-color-border-strong": "#6f7d8a",
    "--mgr-color-border-focus": "#6fb8dd",
    "--mgr-color-accent-base": "#6fb8dd",
    "--mgr-color-accent-hover": "#8cc8e6",
    "--mgr-color-accent-active": "#a6d4ec",
    "--mgr-color-accent-subtle": "#14262f",
    "--mgr-color-accent-on-subtle": "#bfe0f2",
    "--mgr-color-status-success-ink": "#6fd3a0",
    "--mgr-color-status-success-surface": "#0f2419",
    "--mgr-color-status-success-border": "#2c5642",
    "--mgr-color-status-success-solid": "#6fd3a0",
    "--mgr-color-status-warning-ink": "#e3b062",
    "--mgr-color-status-warning-surface": "#241c0c",
    "--mgr-color-status-warning-border": "#5c4a22",
    "--mgr-color-status-warning-solid": "#e3b062",
    "--mgr-color-status-danger-ink": "#f0968c",
    "--mgr-color-status-danger-surface": "#241413",
    "--mgr-color-status-danger-border": "#66302b",
    "--mgr-color-status-danger-solid": "#f0968c",
    "--mgr-color-status-danger-solid-hover": "#f6b3ab",
    "--mgr-color-status-danger-solid-active": "#f9c9c3",
    "--mgr-color-status-info-ink": "#7cc4e4",
    "--mgr-color-status-info-surface": "#10262e",
    "--mgr-color-status-info-border": "#2b525f",
    "--mgr-color-status-info-solid": "#7cc4e4",
    "--mgr-catalog-content-ink": "#5ed2d6",
    "--mgr-catalog-content-field": "#092323",
    "--mgr-catalog-identity-ink": "#9dbdff",
    "--mgr-catalog-identity-field": "#171e2d",
    "--mgr-catalog-security-ink": "#eca3d3",
    "--mgr-catalog-security-field": "#281823",
    "--mgr-catalog-operations-ink": "#c1c382",
    "--mgr-catalog-operations-field": "#1f1f11",
    "--mgr-catalog-platform-ink": "#babec3",
    "--mgr-catalog-platform-field": "#1a1f24",
    "--mgr-shadow-xs": "0 1px 2px rgba(0, 0, 0, 0.5)",
    "--mgr-shadow-sm": "0 2px 8px rgba(0, 0, 0, 0.55)",
    "--mgr-shadow-md": "0 12px 32px -12px rgba(0, 0, 0, 0.72)",
    "--mgr-shadow-lg": "0 32px 64px -24px rgba(0, 0, 0, 0.82)"
  }
};

/** Flat `--mgr-*` map for a mode, for code that has to paint outside CSS (charts, PDF, canvas). */
export function cssVariables(mode = "light") {
  const set = variableSets[mode];
  if (!set) throw new Error('Unknown theme "' + mode + '". Available: ' + Object.keys(variableSets).join(', '));
  return { ...set };
}

/**
 * Set the theme on an element (the document root by default).
 * `mode === null` removes the attribute and hands control back to the OS preference.
 */
export function applyTheme(mode, element = typeof document === 'undefined' ? null : document.documentElement) {
  if (!element) return;
  if (mode === null) element.removeAttribute('data-theme');
  else element.setAttribute('data-theme', mode);
}

export default tokens;
