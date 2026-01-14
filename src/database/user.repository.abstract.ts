import { User } from "src/auth/entities/user";

export abstract class UserRepository {
    abstract getUserByUuid(uuid: string): User;
    abstract getUserByName(name: string): User;
    abstract createUser(name: string, password: string, role: "admin" | "stockman" | "user"): [string, Date]
}
