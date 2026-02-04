import { FastifyReply, FastifyRequest } from "fastify"
import { CreateUserBody } from "../model/user/user.schema"
import { RegisterUserService } from "../userCase/user/register-user. service"



export class userController {
    constructor(private readonly service: RegisterUserService = new RegisterUserService()) {

    }

    async createUser(req: FastifyRequest<{ Body: CreateUserBody }>, reply: FastifyReply) {

        const user = await this.service.exec(req.body);
        if (!user) {
            return reply.status(400).send({ message: "User already exists" });
        }
        return reply.status(201).send(user)
    }
}
