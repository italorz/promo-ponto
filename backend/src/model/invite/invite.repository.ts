import { InviteCreateInput, InviteCreateWithoutCompanyInput, InviteUncheckedCreateInput } from "../../generated/prisma/models";
import { prisma } from "../../lib/prisma";

export class InviteRepository {
    async create(invite: InviteUncheckedCreateInput) {
        invite.token = Math.random().toString(36).substring(2, 10)
        return prisma.invite.create({
            data: invite,
        })
    }
    async getById(id: string) {
        return prisma.invite.findUnique({
            where: {
                id,
            }
        })
    }
    async update(id: string, invite: InviteCreateWithoutCompanyInput) {
        return prisma.invite.update({
            where: {
                id,
            },
            data: invite,
        })
    }
    async getByToken(token: string) {
        return prisma.invite.findUnique({
            where: {
                token,
            }
        })
    }
    async delete(id: string) {
        return prisma.invite.delete({
            where: {
                id,
            }
        })
    }
}