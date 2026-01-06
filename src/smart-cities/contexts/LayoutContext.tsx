'use client'
import { PropsWithChildren, createContext, useState } from 'react'

export type LayoutStore = {
  mobileMenu: boolean
  toggleMobileMenu: () => void
}

export const LayoutContext = createContext<LayoutStore>({} as LayoutStore)

export function LayoutProvider({ children }: PropsWithChildren) {
  const [mobileMenu, setMobileMenu] = useState(false)

  const toggleMobileMenu = () => setMobileMenu(!mobileMenu)

  return (
    <LayoutContext.Provider value={{ mobileMenu, toggleMobileMenu }}>
      {children}
    </LayoutContext.Provider>
  )
}
