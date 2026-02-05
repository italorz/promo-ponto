import { CreateUserBody } from "../../schemas/user.schema";
import { prisma } from "../../lib/prisma";

export class UserRepository {
    async create(user: CreateUserBody) {
        return prisma.user.create({
            data: user,
        })
    }
    async getByEmail(email: string) {
        return prisma.user.findUnique({
            where: {
                email,
            }
        })
    }
    async getById(id: string) {
        return prisma.user.findUnique({
            where: {
                id,
            }
        })
    }
    async update(id: string, user: CreateUserBody) {
        return prisma.user.update({
            where: {
                id,
            },
            data: user,
        })
    }
}