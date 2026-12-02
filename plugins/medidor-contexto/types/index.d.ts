export type Lectura = { percent: number; tokens: number; window: number }

declare module 'claude-code' {
  interface PluginState {
    'medidor-contexto': { lectura: Lectura | null; oculto: boolean }
  }
}
