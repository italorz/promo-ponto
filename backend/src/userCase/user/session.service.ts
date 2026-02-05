import { Role } from "../../generated/prisma/enums";
import { InviteRepository } from "../../model/invite/invite.repository";
import { UserRepository } from "../../model/user/user.repository";
import { UserInCompanyRepository } from "../../model/userInCompany/userInCompany.repository";
type Response = {
    sub: {
        userId: string
        companyId: string
        role: Role
    }
}
export class SessionService {
    /**
     *
     */
    constructor(
        private readonly userInCompanyRepo: UserInCompanyRepository = new UserInCompanyRepository(),
    ) { }
    async exec(userId: string): Promise<Response | null> {
        const userFind = await this.userInCompanyRepo.getByUserId(userId);
        if (!userFind) {
            return null;
        }

        return {
            sub: {
                userId: userId,
                companyId: userFind.companyId,
                role: userFind.role,
            },

        }
    }
}