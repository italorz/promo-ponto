import { FastifyReply, FastifyRequest } from "fastify"
import { CreateUserBody, LoginUserBody } from "../schemas/user.schema"
import { RegisterUserService } from "../userCase/user/register-user. service"
import { AuthService } from "../userCase/user/auth.service";
import { FastifyJWT } from '@fastify/jwt'
import { SessionService } from "../userCase/user/session.service";




export class userController {
    constructor(
        private readonly _register: RegisterUserService = new RegisterUserService(),
        private readonly _auth: AuthService = new AuthService(),
        private readonly _session: SessionService = new SessionService(),
    ) {

    }

    async createUser(req: FastifyRequest<{ Body: CreateUserBody }>, reply: FastifyReply) {

        const user = await this._register.exec(req.body);
        if (!user) {
            return reply.status(400).send({ message: "User already exists" });
        }
        return reply.status(201).send(user)
    }
    async login(req: FastifyRequest<{ Body: LoginUserBody }>, reply: FastifyReply) {

        const { email, password } = req.body;
        const user = await this._auth.exec({ email, password });
        if (!user) {
            return reply.status(400).send({ message: "Invalid credentials" });
        }
        const tokenJWT = reply.jwtSign({ userId: user.userId }, { sign: { expiresIn: "1h" } })
        return reply.status(200).send({ tokenJWT })
    }
    async session(req: FastifyRequest<{ Body: { userId: string } }>, reply: FastifyReply) {
        const { userId } = req.body;
        const user = await this._session.exec(userId);
        if (!user) {
            return reply.status(400).send({ message: "User not found" });
        }
        const tokenJWT = reply.jwtSign({ userId: user.sub.userId, companyId: user.sub.companyId, role: user.sub.role }, { sign: { expiresIn: "1d" } })
        return reply.status(200).send({ tokenJWT })
    }
}
