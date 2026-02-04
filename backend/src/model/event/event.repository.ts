import { EventType } from "../../generated/prisma/enums";
import { prisma } from "../../lib/prisma";
import { CreateEventBody } from "./event.schema";

export class EventRepository {
    /**
     *
     */
    constructor() { }
    async create(event: CreateEventBody) {
        return prisma.event.create({
            data: event,
        })
    }
    async findByUserId(companyId: string, userId: string, skip: number, take: number) {
        return prisma.event.findMany({
            where: {
                companyId,
                userId,
            },
            skip,
            take,
        })
    }
    async findAll(companyId: string, skip: number, take: number) {
        return prisma.event.findMany({
            where: {
                companyId,
            },
            skip,
            take,
        })
    }
    async findById(companyId: string, eventId: string) {
        return prisma.event.findUnique({
            where: {
                companyId,
                id: eventId,
            },

        })
    }
    async findByEventType(companyId: string, eventTypeId: EventType, skip: number, take: number) {
        return prisma.event.findMany({
            where: {
                companyId,
                eventType: eventTypeId,
            },
            skip,
            take,
        })
    }
    async createEvent(companyId: string, event: CreateEventBody) {

        const company = await prisma.company.findUnique({
            where: {
                id: companyId,
            },
        })
        if (!company) {
            return null
        }
        return prisma.event.create({
            data: event,
        })
    }
}