import { UserInCompanyCreateWithoutCompanyInput, UserInCompanyUncheckedCreateInput } from "../../generated/prisma/models";
import { prisma } from "../../lib/prisma";

export class UserInCompanyRepository {
    async create(userInCompany: UserInCompanyUncheckedCreateInput) {
        return prisma.userInCompany.create({
            data: userInCompany,
        })
    }
    async getById(id: string) {
        return prisma.userInCompany.findUnique({
            where: {
                id,
            }
        })
    }
    async update(id: string, userInCompany: UserInCompanyCreateWithoutCompanyInput) {
        return prisma.userInCompany.update({
            where: {
                id,
            },
            data: userInCompany,
        })
    }
    async delete(id: string) {
        return prisma.userInCompany.delete({
            where: {
                id,
            }
        })
    }
    async getUserInCompanyByUserId(userId: string) {
        return prisma.userInCompany.findMany({
            where: {
                userId,
            }
        })
    }
}