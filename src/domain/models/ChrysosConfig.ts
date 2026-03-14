/**
 * @domain Pure domain model — zero external dependencies.
 *
 * ChrysosState es el contrato raíz que Firestore debe cumplir.
 * Cualquier cambio aquí propaga type-safety a toda la app (infrastructure → UI).
 */

export interface Theme {
  primary: string;          // CSS color  — e.g. '#ffd700'
  blur: string | number;    // CSS value or raw number — n8n writes 10, app reads '10px'
  bg: string;               // CSS color  — e.g. '#0a0a0c'
  opacity?: number;         // 0–1
}

export interface Layout {
  mode: 'chat' | 'workspace' | 'dashboard' | 'editor';
}

export interface ChrysosState {
  theme: Theme;
  layout: Layout;
  system_status: string;    // e.g. 'ONLINE' | 'MAINTENANCE'
  system_reply?: string;    // Gemini's human-readable response, displayed in ChatMode
}

/**
 * @deprecated Use ChrysosState. Alias kept for backward-compat during migration.
 */
export type ChrysosConfig = ChrysosState;
