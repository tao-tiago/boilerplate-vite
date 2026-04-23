import { z } from "zod"

export const handleSubmitRegisterSchema = z.object({
  username: z.string().transform((email) => email.trim().toLocaleLowerCase()),
  password: z.string()
})

export type IhandleSubmitRegister = z.infer<typeof handleSubmitRegisterSchema>
