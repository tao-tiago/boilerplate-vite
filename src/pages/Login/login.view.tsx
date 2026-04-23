import { Button, Input } from "@chakra-ui/react"

import { useInit } from "@/hooks/useInit/useInit.hook"
import { CenterView } from "@/layouts/center/center.view"

import { useLogin } from "./login.hook"
import { Form } from "./login.styled"

export const LoginView = () => {
  const { vm } = useLogin(useInit())

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = vm.formValidateLogin

  return (
    <CenterView>
      <Form onSubmit={handleSubmit(vm.handleLogin)}>
        <div className="field">
          <Input height={50} placeholder="E-mail" type="text" {...register("email")} />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>

        <div className="field">
          <Input height={50} placeholder="Senha" type="password" {...register("password")} />
          {errors.password && <p className="error">{errors.password.message}</p>}
        </div>

        <Button type="submit" isLoading={false}>
          Entrar
        </Button>
      </Form>
    </CenterView>
  )
}
