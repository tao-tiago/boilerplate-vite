import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

import { GlobalProps } from "@/hooks/useInit/useInit.model"

import { HandleLoginProps, HandleLoginSchema } from "./login.schema"

export const useLogin = ({ router, useGlobalContext }: GlobalProps) => {
  useEffect(() => {
    document.title = "Login Page"
  }, [])

  const handleLogin = ({ username, password }: HandleLoginProps) => {
    // eslint-disable-next-line no-console
    console.log({ username, password })
  }

  const formValidateLogin = useForm<HandleLoginProps>({
    resolver: zodResolver(HandleLoginSchema)
  })

  return {
    vm: {
      router,
      useGlobalContext,
      handleLogin,
      formValidateLogin
    }
  }
}
