import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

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

    @CreateDateColumn({ type: "timestamptz" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updated_at: Date;
}
