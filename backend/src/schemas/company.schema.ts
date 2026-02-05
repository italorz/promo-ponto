import z from "zod"

export const CreateCompanyBodySchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string(),
})
export type CreateCompanyBody = z.infer<typeof CreateCompanyBodySchema>