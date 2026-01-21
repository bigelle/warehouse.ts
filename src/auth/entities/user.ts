import { UserRole } from "src/roles/role.enum";
import { Transaction } from "src/transactions/entities/transaction";
import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("User")
export class User {
    @PrimaryGeneratedColumn("uuid")
    uuid: string;

    @Index({ unique: true })
    @Column({ type: "varchar", length: 64})
    username: string;

    @Column({ type: "varchar", length: 255 })
    hashed_password: string;

    @Column({ type: "varchar", length: 16 })
    role: UserRole;

    @OneToMany(() => Transaction, (transaction) => transaction.creator)
    transactions: Transaction[]

    @CreateDateColumn({ type: "timestamptz" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updated_at: Date;
}

