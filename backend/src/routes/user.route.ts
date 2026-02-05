import { FastifyInstance } from 'fastify'
import { CreateUserBodySchema, LoginUserBodySchema } from '../schemas/user.schema'
import { app } from '../server'
import { userController } from '../controller/user.controller'

export function userRoutes(app: FastifyInstance) {
    app.get('/', async (req, reply) => {
        return { status: 'ok' }
    })
    app.post('/', {
        schema: {
            body: CreateUserBodySchema,
        }
    }, new userController().createUser)

    app.post('/login', {
        schema: {
            body: LoginUserBodySchema,
        }
    }, new userController().login)

    app.post('/session', {
        schema: {
            body: LoginUserBodySchema,
        }
    }, new userController().session)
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