import { User } from "src/auth/entities/user";

export abstract class UserRepository {
    abstract getUserByUuid(uuid: string): Promise<User>;
    abstract getUserByName(name: string): Promise<User>;
    abstract createUser(name: string, password: string, role: "admin" | "stockman" | "user"): Promise<[string, Date]>
}
