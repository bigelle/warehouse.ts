export class User {
    uuid: string;
    username: string;
    hashed_password: string;
    role: UserRole;
    created_at: Date;
    updated_at: Date;

    constructor(username: string, password: string, role: UserRole) {
        this.uuid = crypto.randomUUID();
        this.username = username;
        this.hashed_password = password;
        this.role = role;
        this.created_at = new Date();
        this.updated_at = new Date();
    }
}

export enum UserRole {
    Admin = "admin",
    Stockman = "stockman",
    User = "user"
}
