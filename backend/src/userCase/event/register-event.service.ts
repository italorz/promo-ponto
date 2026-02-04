import { EventRepository } from "../../model/event/event.repository";
import { CreateEventBody } from "../../model/event/event.schema";

export class RegisterEventService {
    constructor(private readonly eventRepository: EventRepository = new EventRepository()) {

    }
    async exec(companyId: string, event: CreateEventBody) {
        return this.eventRepository.createEvent(companyId, event)
    }
}