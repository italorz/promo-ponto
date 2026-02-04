import { z } from "zod"

export const createInviteSchema = z.object({
    companyId: z.string().uuid(),
    role: z.enum(["internal_admin", "internal", "external_admin", "externals"]),
})
export type CreateInviteBody = z.infer<typeof createInviteSchema>
