import { create } from 'zustand'

export const useStore = create((set) => ({
  clientData: {},
  diagnostic: null,
  promptMaestro: '',
  generatedSystem: null,
  production: {
    funnel: null,
    landing: null,
    ads: [],
    kpis: null,
  },

  setClientData: (data) => set({ clientData: data }),
  setDiagnostic: (data) => set({ diagnostic: data }),
  setPrompt: (prompt) => set({ promptMaestro: prompt }),
  setGeneratedSystem: (system) =>
    set({
      generatedSystem: system,
      diagnostic: system?.diagnostico || null,
      promptMaestro: system?.promptMaestro || '',
      production: {
        funnel: system?.embudo || null,
        landing: system?.landingCopy || null,
        ads: [],
        kpis: system?.kpis || null,
      },
    }),
  setProduction: (data) =>
    set((state) => ({
      production: { ...state.production, ...data },
    })),
}))
