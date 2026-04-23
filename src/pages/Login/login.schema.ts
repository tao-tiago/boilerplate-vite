import { z } from "zod"

export const HandleLoginSchema = z.object({
  email: z.email("Invalid email format").transform((email) => email.trim().toLocaleLowerCase()),
  password: z.string().min(6, "Password must be at least 6 characters")
})

export type HandleLoginProps = z.infer<typeof HandleLoginSchema>
