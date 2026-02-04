import { CompanyRepository } from "../../model/company/company.repository";
import { UserRepository } from "../../model/user/user.repository";
import { CreateUserBody } from "../../model/user/user.schema";
import { hash } from "bcryptjs"
type Response = {
    id: string;
    name: string;
    email: string;
}


export class RegisterUserService {
    constructor(private readonly repo: UserRepository = new UserRepository(),
        private readonly companyRepo: CompanyRepository = new CompanyRepository(),
    ) {

    }
    async exec(user: CreateUserBody): Promise<Response | null> {
        const userExist = await this.repo.getByEmail(user.email);
        if (userExist) {
            return null;
        }
        const hashedPassword = await hash(user.password, 10);
        const newUser = await this.repo.create({
            name: user.name,
            email: user.email,
            password: hashedPassword,
        });

        return newUser;

    }
}