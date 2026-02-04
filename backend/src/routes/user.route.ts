import { FastifyInstance } from 'fastify'
import { CreateUserBodySchema } from '../model/user/user.schema'

export function userRoutes(app: FastifyInstance) {
    app.get('/', async (req, reply) => {
        return { status: 'ok' }
    })
    app.post('/', {
        schema: {
            body: CreateUserBodySchema,
        }
    }, async (req, reply) => {
        return { status: 'ok' }
    })
    app.get('/:id', async (req, reply) => {
        return { status: 'ok' }
    })
    app.put('/:id', async (req, reply) => {
        return { status: 'ok' }
    })
    app.delete('/:id', async (req, reply) => {
        return { status: 'ok' }
    })
}