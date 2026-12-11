import { useState, type ReactNode } from 'react'
import { ToneContext, type HeaderTone } from '../lib/tone'

export function ToneProvider({ children }: { children: ReactNode }) {
  const [tone, setTone] = useState<HeaderTone>('over-dark')
  return <ToneContext.Provider value={{ tone, setTone }}>{children}</ToneContext.Provider>
}
