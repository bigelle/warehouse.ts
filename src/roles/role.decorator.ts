import { SetMetadata } from "@nestjs/common";
import { UserRole } from "./role.enum";

export const ROLE_KEY = "role";
export const Roles = (role: UserRole | UserRole[]) => SetMetadata(ROLE_KEY, role)
