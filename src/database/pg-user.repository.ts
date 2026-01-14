import { User } from "src/auth/entities/user";
import { UserRepository } from "./user.repository.abstract";
import { Injectable } from "@nestjs/common";

@Injectable()
export class PgUserRepository implements UserRepository {
    createUser(name: string, password: string, role: "admin" | "stockman" | "user"): [string, Date] {
        throw new Error("not yet implemented");
    }

    getUserByUuid(uuid: string): User {
        throw new Error("not yet implemented");
    }

    getUserByName(name: string): User {
        throw new Error("not yet implemented");
    }
}
