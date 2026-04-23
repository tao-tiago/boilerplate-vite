import { NavigateFunction } from "react-router-dom"

import { GlobalContextProps } from "@/app/contexts/global.context"

export type GlobalProps = {
  useGlobalContext: () => GlobalContextProps
  navigate: NavigateFunction
}
