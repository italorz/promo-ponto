import z from "zod";

const InCompanyCreateSchema = z.object({
    userId: z.string(),
    token: z.string(),
})

export type InCompanyCreateBody = z.infer<typeof InCompanyCreateSchema>
