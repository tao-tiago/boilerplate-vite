import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

import { GlobalProps } from "@/hooks/useInit/useInit.model"

import { HandleLoginProps, HandleLoginSchema } from "./login.schema"

export const useLogin = ({ useGlobalContext, navigate }: GlobalProps) => {
  useEffect(() => {
    document.title = "Login Page"
  }, [])

  const handleLogin = ({ email, password }: HandleLoginProps) => {
    // eslint-disable-next-line no-console
    console.log({ email, password })
    navigate("/home")
  }

  const formValidateLogin = useForm<HandleLoginProps>({
    resolver: zodResolver(HandleLoginSchema)
  })

  return {
    vm: {
      useGlobalContext,
      navigate,
      handleLogin,
      formValidateLogin
    }
  }
}
