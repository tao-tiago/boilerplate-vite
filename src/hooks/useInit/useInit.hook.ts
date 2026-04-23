import { useNavigate } from "react-router-dom"
import { useContextSelector } from "use-context-selector"

import { GlobalContext } from "@/contexts/global.context"

import { GlobalProps } from "./useInit.model"

export function useInit(): GlobalProps {
  const useGlobalContext = () => {
    return useContextSelector(GlobalContext, (state) => state)
  }
  const navigate = useNavigate()

  return {
    useGlobalContext,
    navigate
  }
}
