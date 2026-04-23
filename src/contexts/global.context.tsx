import { ReactNode } from "react"
import { createContext } from "use-context-selector"

export type GlobalContextProps = object

export const GlobalContext = createContext<GlobalContextProps>(
  {} as GlobalContextProps
)

export function GlobalProvider({
  children
}: Readonly<{ children: ReactNode }>) {
  const contextValue = {} as GlobalContextProps

  return (
    <GlobalContext.Provider value={contextValue}>
      {children}
    </GlobalContext.Provider>
  )
}
