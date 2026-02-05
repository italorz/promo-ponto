import { compare } from "bcryptjs";
import { LoginUserBody } from "../../schemas/user.schema";
import { UserInCompanyRepository } from "../../model/userInCompany/userInCompany.repository";
import { UserRepository } from "../../model/user/user.repository";

type Response = {
    userId: string
}
export class AuthService {
    constructor(
        private readonly userInCompanyRepo: UserInCompanyRepository = new UserInCompanyRepository(),
        private readonly repo: UserRepository = new UserRepository()) { }
    async exec(data: LoginUserBody): Promise<Response | null> {
        const user = await this.repo.getByEmail(data.email);
        if (!user) {
            return null;
        }
        const ok = await compare(data.password, user.password);
        if (!ok) {
            return null;
        }
        const result = {
            userId: user.id!,
        }


        return result;

    }
}