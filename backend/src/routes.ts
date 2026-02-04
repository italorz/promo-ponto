import { FastifyInstance } from "fastify"

import { userRoutes } from './routes/user.route'

export function routes
    (app: FastifyInstance) {
    app.get('/health', async (req, reply) => {
        return { status: 'ok' }
    })
    app.register(userRoutes, {
        prefix: '/user',
    })
}
