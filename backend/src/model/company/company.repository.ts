import { CompanyCreateInput, CompanyUncheckedCreateInput } from "../../generated/prisma/models";
import { prisma } from "../../lib/prisma";

export class CompanyRepository {
    async create(company: CompanyUncheckedCreateInput) {
        return prisma.company.create({
            data: company,
        })
    }
    async getById(id: string) {
        return prisma.company.findUnique({
            where: {
                id,
            }
        })
    }
    async getByCnpj(cnpj: string) {
        return prisma.company.findMany({
            where: {
                cnpj,
            }
        })
    }
    async getByName(name: string) {
        return prisma.company.findFirst({
            where: {
                name
            }
        })
    }
    async update(id: string, company: CompanyUncheckedCreateInput) {
        return prisma.company.update({
            where: {
                id,
            },
            data: company,
        })
    }
    async delete(id: string) {
        return prisma.company.delete({
            where: {
                id,
            }
        })
    }

}