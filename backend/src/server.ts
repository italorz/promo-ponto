import Fastify from 'fastify'
import cors from '@fastify/cors'
import { routes } from './routes'
import type { ZodTypeProvider } from 'fastify-type-provider-zod'
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod'
import fastifyJWT from '@fastify/jwt'

export const app = Fastify({ logger: true }).withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(fastifyJWT, {
    secret: '123456',
})

app.register(cors)
app.register(routes)

app.listen({ port: 3000 }).then(() => {
    console.log('Server is running on port 3000')
})


