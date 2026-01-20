import { User } from "src/auth/entities/user";
import { UserRepository } from "./user.repository.abstract";
import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserRole } from "src/roles/role.enum";

@Injectable()
export class PgUserRepository extends UserRepository {
    constructor(
        @InjectRepository(User)
        private readonly repo: Repository<User>,
    ) {
        super()
    }

    async createUser(username: string, hashed_password: string, role: UserRole): Promise<[string, Date]> {
        try {
            const created = await this.repo.save(
                this.repo.create({ username, hashed_password, role })
            )
            return [created.uuid, created.created_at]
        } catch (e: any) {
            if (e?.code === "23505") throw new ConflictException("user already exists")
            throw e;
        }
    }

    async getUserByUuid(uuid: string): Promise<User> {
        const u = await this.repo.findOne({ where: { uuid } });
        if (!u) {
            throw new NotFoundException("user not found");
        }
        return u
    }

    async getUserByName(username: string): Promise<User> {
        const u = await this.repo.findOne({ where: { username } });
        if (!u) {
            throw new NotFoundException("user not found");
        }
        return u
    }
}
