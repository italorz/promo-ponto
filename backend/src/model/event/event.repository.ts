import { EventType } from "../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";
import { CreateEventBody } from "../../schemas/event.schema";

export class EventRepository {

    async create(event: CreateEventBody) {
        return prisma.event.create({
            data: event,
        })
    }
    async getByUserId(userId: string, skip: number, take: number) {
        return prisma.event.findMany({
            where: {
                userId,
            },
            skip,
            take,
        })
    }
    async getAll(companyId: string, skip: number, take: number) {
        return prisma.event.findMany({
            where: {
                companyId,
            },
            skip,
            take,
        })
    }
    async getById(eventId: string) {
        return prisma.event.findUnique({
            where: {

                id: eventId,
            },

        })
    }
    async getByEventType(companyId: string, eventTypeId: EventType, skip: number, take: number) {
        return prisma.event.findMany({
            where: {
                companyId,
                eventType: eventTypeId,
            },
            skip,
            take,
        })
    }

}