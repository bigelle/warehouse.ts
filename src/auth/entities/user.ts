import { UserRole } from "src/roles/role.enum";
import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("User")
export class User {
    @PrimaryGeneratedColumn("uuid")
    uuid: string;

    @Index({ unique: true })
    @Column({ type: "varchar", length: 64, unique: true })
    username: string;

    @Column({ type: "varchar", length: 255 })
    hashed_password: string;

    @Column({ type: "varchar", length: 16 })
    role: UserRole;

    @CreateDateColumn({ type: "timestamptz" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updated_at: Date;
}

