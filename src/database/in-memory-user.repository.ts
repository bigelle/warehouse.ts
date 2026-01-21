import { User, } from "src/auth/entities/user";
import { UserRepository } from "./user.repository.abstract";
import { Injectable } from "@nestjs/common";
import { UserRole } from "src/roles/role.enum";

@Injectable()
export class InMemoryUserRepository extends UserRepository {
    private users: User[] = [];

    constructor() {
        super()
    }

    async getUserByName(name: string): Promise<User> {
        const user = this.users.find(u => u.username === name);

        if (!user) {
            throw new Error("user not found")
        }

        return user;
    }

    async getUserByUuid(uuid: string): Promise<User> {
        const user = this.users.find(u => u.uuid === uuid);

        if (!user) {
            throw new Error("user not found")
        }

        return user;
    }

    async createUser(name: string, password: string, role: UserRole): Promise<[string, Date]> {
        const uuid = crypto.randomUUID();
        const now = new Date;
        this.users.push({
            uuid: uuid,
            username: name,
            hashed_password: password,
            role: role,
            transactions: [],
            created_at: now,
            updated_at: now,
        });
        return [uuid, now]
    }
}
