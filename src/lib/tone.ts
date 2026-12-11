import { createContext, useContext } from 'react'

export type HeaderTone = 'over-dark' | 'over-light'

interface Ctx {
  tone: HeaderTone
  setTone: (t: HeaderTone) => void
}

export const ToneContext = createContext<Ctx>({ tone: 'over-dark', setTone: () => {} })

export const useHeaderTone = () => useContext(ToneContext)
