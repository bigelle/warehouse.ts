import { Transaction } from "src/transactions/entities/transaction";
import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("Item")
export class Item {
    @PrimaryGeneratedColumn("uuid")
    uuid: string;

    @Index({ unique: true })
    @Column({ type: "varchar", length: 64, unique: true })
    name: string;

    @Column({ type: "varchar", length: 300 })
    description?: string;

    @Column({ type: "int", })
    quantity: number;

    @OneToMany(() => Transaction, (transaction) => transaction.item)
    transactions: Transaction[]

    @CreateDateColumn({ name: "created_at", type: "timestamptz" })
    created_at: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
    updated_at: Date;
}
