import { Button, Input, useTheme } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"

import { CenterView } from "@/layouts/center/center.view"

import {
  handleSubmitRegisterSchema,
  IhandleSubmitRegister
} from "./login.schema"
import { FieldWrap, Form, Logo } from "./login.styled"

const Login = () => {
  const theme = useTheme()

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<IhandleSubmitRegister>({
    resolver: zodResolver(handleSubmitRegisterSchema)
  })

  const handleSubmitRegister = ({
    username,
    password
  }: IhandleSubmitRegister) => {
    // eslint-disable-next-line no-console
    console.log({ username, password })
  }

  useEffect(() => {
    document.title = "Login Page"
  }, [theme])

  return (
    <CenterView>
      <FieldWrap>
        <Logo backgroundImage={theme.images.logoLogin}>
          {theme.content.project}
        </Logo>

        <Form onSubmit={handleSubmit(handleSubmitRegister)}>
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

export default Login
