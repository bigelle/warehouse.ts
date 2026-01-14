import { User, } from "src/auth/entities/user";
import { UserRepository } from "./user.repository.abstract";
import { Injectable } from "@nestjs/common";
import { UserRole } from "src/roles/role.enum";

@Injectable()
export class InMemoryUserRepository implements UserRepository {
    private users: User[] = [];

    getUserByName(name: string): User {
        const user = this.users.find(u => u.username === name);

        if (!user) {
            throw new Error("user not found")
        }

        return user;
    }

    getUserByUuid(uuid: string): User {
        const user = this.users.find(u => u.uuid === uuid);

        if (!user) {
            throw new Error("user not found")
        }

        return user;
    }

    createUser(name: string, password: string, role: UserRole): [string, Date] {
        let user = new User(name, password, role);
        this.users.push(user);
        return [user.uuid, new Date]
    }
}
