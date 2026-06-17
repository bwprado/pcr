'use client'

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type PcrFrameVariant = 'default' | 'primary'

type PcrFrameThemeContextValue = {
  variant: PcrFrameVariant
  setVariant: (variant: PcrFrameVariant) => void
  isPrimary: boolean
}

const PcrFrameThemeContext = createContext<PcrFrameThemeContextValue | null>(
  null
)

export function PcrFrameThemeProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<PcrFrameVariant>('default')

  const value = useMemo(
    () => ({
      variant,
      setVariant,
      isPrimary: variant === 'primary',
    }),
    [variant]
  )

  return (
    <PcrFrameThemeContext.Provider value={value}>
      {children}
    </PcrFrameThemeContext.Provider>
  )
}

export function usePcrFrameTheme() {
  const context = useContext(PcrFrameThemeContext)
  if (!context) {
    throw new Error('usePcrFrameTheme must be used within PcrFrameThemeProvider')
  }
  return context
}
