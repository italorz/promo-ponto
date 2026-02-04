import { InviteRepository } from "../../model/invite/invite.repository";
import { UserInCompanyRepository } from "../../model/userInCompany/userInCompany.repository";
import { InCompanyCreateBody } from "../../model/userInCompany/userInCompany.schema";
import { Role } from "../../generated/prisma/enums";
type Response = {
    userId: string;
    cnpj: string;
    role: Role;
}
export class DefineUserByTokenService {
    constructor(private readonly repo: UserInCompanyRepository = new UserInCompanyRepository(),
        private readonly inviteRepo: InviteRepository = new InviteRepository()
    ) {

    }
    async exec(data: InCompanyCreateBody): Promise<Response | null> {
        const token = await this.inviteRepo.getByToken(data.token);
        if (!token) {
            return null;
        }
        const newInCompany = await this.repo.create({
            userId: data.userId,
            companyId: token.companyId,
            role: token.role,
        });
        const company = await this.repo.getById(token.companyId);
        if (!company) {
            return null;
        }

        return {
            userId: newInCompany.userId,
            cnpj: company.id,
            role: newInCompany.role,
        };

    }
}