import { UserRole } from "src/roles/role.enum";

export class AuthRegisterDto {
    username: string;
    password: string;
    role: UserRole;

    constructor(username: string, password: string, role: UserRole) {
        this.username = username;
        this.password = password;
        this.role = role;
    }
}
