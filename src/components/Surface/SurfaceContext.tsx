// Wash or panel for the controls inside a surface.
// Dialog, SidePanel, and BottomSheet provide panel. The default is wash.
// An explicit surface prop still wins.

import { createContext, useContext, type ReactNode } from 'react'

export type SurfaceContextValue = 'wash' | 'panel'

export const SurfaceContext = createContext<SurfaceContextValue>('wash')

export function useSurfaceContext(): SurfaceContextValue {
  return useContext(SurfaceContext)
}

export function SurfaceProvider({
  value,
  children,
}: {
  value: SurfaceContextValue
  children: ReactNode
}) {
  return <SurfaceContext.Provider value={value}>{children}</SurfaceContext.Provider>
}
