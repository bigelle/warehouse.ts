import { InjectRepository } from "@nestjs/typeorm";
import { CreateTransactionInput, TransactionCursor, TransactionRepository } from "./transaction.repository.abstract";
import { Repository } from "typeorm";
import { Transaction } from "src/transactions/entities/transaction";
import { BadRequestException, Injectable } from "@nestjs/common";

@Injectable()
export class PgTransactionRepository extends TransactionRepository {
    constructor(
        @InjectRepository(Transaction)
        private readonly repo: Repository<Transaction>
    ) {
        super()
    }

    async getAllTransactions(limit: number = 20, cursor?: TransactionCursor): Promise<Transaction[]> {
        const qb = this.repo.createQueryBuilder("e")
            .orderBy("e.created_at", "DESC")
            .addOrderBy("e.uuid", "DESC")
            .take(limit);

        if (cursor) {
            const cursorDate = cursor.date
                ? new Date(cursor.date)
                : undefined;

            if (cursorDate && Number.isNaN(cursorDate.getTime())) {
                throw new BadRequestException("Invalid cursor date");
            }

            qb.andWhere("(e.created_at < :dt) OR (e.created_at = :dt AND e.uuid < :id)",
                { dt: cursorDate, id: cursor.uuid });
        }

        return await qb.getMany();
    }

    getTransactionsByCreator(creator_uuid: string): Promise<Transaction[]> {
        creator_uuid
        throw new Error("Method not implemented.");
    }

    getTransactionByUuid(uuid: string): Promise<Transaction> {
        uuid
        throw new Error("Method not implemented.");
    }

    async createTransactionIfNotExists(input: CreateTransactionInput): Promise<Transaction> {
        const existing = await this.repo.findOne({
            where: { request_id: input.requestId },
        });

        if (existing) {
            return existing;
        }

        const now = input.eventAt ?? new Date();
        const transaction = this.repo.create({
            request_id: input.requestId,
            creator_uuid: input.userId,
            item_uuid: input.itemId,
            event_at: now,
            action: input.action,
            quantity: input.quantity,
            description: input.description ?? "",
        });

        try {
            return await this.repo.save(transaction);
        } catch (e: any) {
            if (e?.code === "23505") {
                const created = await this.repo.findOne({
                    where: { request_id: input.requestId },
                });
                if (created) {
                    return created;
                }
            }
            throw e;
        }
    }

    updateTransaction(uuid: string, quantity?: number, description?: string): Promise<Transaction> {
        uuid
        quantity
        description
        throw new Error("Method not implemented.");
    }

    deleteTransaction(uuid: string): Promise<void> {
        uuid
        throw new Error("Method not implemented.");
    }
}
