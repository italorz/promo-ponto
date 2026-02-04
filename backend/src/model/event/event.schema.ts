import z from "zod";
import { EventType } from "../../generated/prisma/enums"
import { Event } from "../../generated/prisma/client"
export const CreateEventBodySchema = z.object({
    name: z.string(),
    userId: z.string(),
    companyId: z.string(),
    eventType: z.nativeEnum(EventType),
    monitorTime: z.number().optional(),
    createdAt: z.date().optional(),
    updatedAt: z.date().optional(),
})
export type CreateEventBody = z.infer<typeof CreateEventBodySchema>