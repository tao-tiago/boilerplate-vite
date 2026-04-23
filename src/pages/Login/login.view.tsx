import { Button, Input } from "@chakra-ui/react"

import { useInit } from "@/hooks/useInit/useInit.hook"
import { CenterView } from "@/layouts/center/center.view"

import { useLogin } from "./login.hook"
import { FieldWrap, Form, Logo } from "./login.styled"

export const LoginView = () => {
  const { vm } = useLogin(useInit())

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = vm.formValidateLogin

  return (
    <CenterView>
      <FieldWrap>
        <Logo>Name</Logo>

        <Form onSubmit={handleSubmit(vm.handleLogin)}>
          <h3 className="title">Login</h3>

          <div className="fieldsWrap">
            <div className="field">
              <Input
                height={50}
                placeholder="E-mail"
                type="text"
                {...register("username")}
              />
              {errors.username && (
                <p className="error">{errors.username.message}</p>
              )}
            </div>

            <div className="field">
              <Input
                height={50}
                placeholder="Senha"
                type="password"
                {...register("password")}
              />
              {errors.password && (
                <p className="error">{errors.password.message}</p>
              )}
            </div>
          </div>

          <Button type="submit" isLoading={false}>
            Entrar
          </Button>
        </Form>
      </FieldWrap>
    </CenterView>
  )
}
