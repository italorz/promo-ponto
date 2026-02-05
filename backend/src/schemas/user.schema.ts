import { z } from "zod"

export const CreateUserBodySchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string(),
})

export type CreateUserBody = z.infer<typeof CreateUserBodySchema>

export const LoginUserBodySchema = z.object({
    email: z.string().email(),
    password: z.string(),
})

export type LoginUserBody = z.infer<typeof LoginUserBodySchema>