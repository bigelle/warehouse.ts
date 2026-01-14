import { User, } from "src/auth/entities/user";
import { UserRepository } from "./user.repository.abstract";
import { Injectable } from "@nestjs/common";
import { UserRole } from "src/roles/role.enum";

@Injectable()
export class InMemoryUserRepository implements UserRepository {
    private users: User[] = [];

    constructor() {
        const user = new User("user", "$2b$10$a0otn9jZa2BF8I67Jzcjje5JC3cB/Mm0J/Q5275czACGvKkr0N/sG", UserRole.User);
        const stockman = new User("stockman", "$2b$10$RTZR1V15H6OW1aBs6t7KbOFDVxwuMHwk3JNS102lyIdZ.LQV1uaeW", UserRole.Stockman);
        const admin = new User("admin", "$2b$10$VhY2zz/Ylf0jjsbesEWyxepniQvVXOA9KbGNpP79DGb8btPGO205y", UserRole.Admin);

        this.users.push(user, stockman, admin);
    }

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
