import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { TransactionAction } from "../transaction-action.enum";
import { User } from "src/auth/entities/user";
import { Item } from "src/items/entities/item";

@Entity("Transaction")
@Index(['request_id'], { unique: true })
export class Transaction {
    @PrimaryGeneratedColumn("uuid")
    uuid: string;

    @Column({ type: "varchar", name: "request_id", length: 80 })
    request_id: string;

    @Column({ name: "creator_uuid", type: "uuid" })
    creator_uuid: string;

    @ManyToOne(() => User, (user) => user.transactions, {
        onDelete: 'RESTRICT'
    })
    @JoinColumn({ name: "creator_uuid" })
    creator: User;

    @Column({ name: "item_uuid", type: "uuid" })
    item_uuid: string;

    @ManyToOne(() => Item, (item) => item.transactions, {
        onDelete: 'RESTRICT'
    })
    @JoinColumn({ name: "item_uuid" })
    item: Item;

    @Column({ type: "enum", enum: TransactionAction })
    action: TransactionAction;

    @Column({ type: "int" })
    quantity: number;

    @Column({ type: "text", nullable: true })
    description?: string;

    @Column({ name: "event_at", type: "timestamptz" })
    event_at: Date;

    @CreateDateColumn({ name: "created_at", type: "timestamptz" })
    created_at: Date;

    @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
    updated_at: Date;
}
