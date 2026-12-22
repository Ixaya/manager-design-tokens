export type ThemeMode = 'light' | 'dark';

export interface DesignTokens {
  meta: { name: string; version: string; prefix: string; modes: ThemeMode[]; defaultMode: ThemeMode; inherits: string };
  color: Record<ThemeMode, Record<string, string>>;
  /** Generated --mgr-catalog-<category>-<ink|field>: the colour of a module category, per mode. */
  catalog: Record<ThemeMode, Record<string, Record<string, string>>>;
  typography: Record<string, Record<string, string>>;
  space: Record<string, string>;
  radius: Record<string, string>;
  shadow: Record<ThemeMode, Record<string, string>>;
  motion: { duration: Record<string, string>; easing: Record<string, string> };
  breakpoint: Record<string, string>;
  size: Record<string, string | Record<string, string>>;
  z: Record<string, string>;
  contrast: Array<{ fg: string; bg: string; min: number; note?: string }>;
}

export declare const tokens: DesignTokens;
export declare const modes: ThemeMode[];
export declare function cssVariables(mode?: ThemeMode): Record<string, string>;
export declare function applyTheme(mode: ThemeMode | null, element?: Element | null): void;
export default tokens;
