import { z } from "zod"

export const HandleLoginSchema = z.object({
  username: z.string().transform((email) => email.trim().toLocaleLowerCase()),
  password: z.string()
})

export type HandleLoginProps = z.infer<typeof HandleLoginSchema>
