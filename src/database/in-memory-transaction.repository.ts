import { Injectable } from "@nestjs/common";
import { CreateTransactionInput, TransactionCursor, TransactionRepository } from "./transaction.repository.abstract";
import { Transaction } from "src/transactions/entities/transaction";
import { TransactionAction } from "src/transactions/transaction-action.enum";
import { User } from "src/auth/entities/user";
import { Item } from "src/items/entities/item";

@Injectable()
export class InMemoryTransactionRepository implements TransactionRepository {
    private transactions: Transaction[] = [];

    constructor() {
        this.transactions.push(
        );
    }

    async getAllTransactions(limit: number = 20, cursor?: TransactionCursor): Promise<Transaction[]> {
        let items = [...this.transactions].sort((a, b) => {
            const created = b.created_at.getTime() - a.created_at.getTime();
            if (created !== 0) return created;
            return b.uuid.localeCompare(a.uuid);
        });

        if (cursor) {
            const cursorDate = cursor.date ? new Date(cursor.date) : undefined;
            if (cursorDate && Number.isNaN(cursorDate.getTime())) {
                throw new Error("Invalid cursor date");
            }

            if (cursorDate && cursor?.uuid) {
                items = items.filter((t) =>
                    t.created_at < cursorDate
                    || (t.created_at.getTime() === cursorDate.getTime() && t.uuid < cursor.uuid)
                );
            }
        }

        return items.slice(0, limit);
    }

    async getTransactionsByCreator(creator_uuid: string): Promise<Transaction[]> {
        return this.transactions.filter(t => t.creator_uuid === creator_uuid);
    }

    async getTransactionByUuid(uuid: string): Promise<Transaction> {
        const transaction = this.transactions.find(t => t.uuid === uuid);
        if (!transaction) {
            throw new Error("transaction not found");
        }
        return transaction;
    }

    async createTransactionIfNotExists(input: CreateTransactionInput): Promise<Transaction> {
        const existing = this.transactions.find(t => t.request_id === input.requestId);
        if (existing) {
            return existing;
        }

        const now = input.eventAt ?? new Date();
        const transaction = {
            uuid: crypto.randomUUID(),
            request_id: input.requestId,
            creator: new User,
            creator_uuid: input.userId,
            item: new Item,
            item_uuid: input.itemId,
            event_at: now,
            action: input.action,
            quantity: input.quantity,
            description: "",
            created_at: now,
            updated_at: now,
        };
        
        if (input.description) {
            transaction.description = input.description
        }

        this.transactions.push(transaction);
        return transaction;
    }

    async updateTransaction(uuid: string, quantity?: number, description?: string): Promise<Transaction> {
        const transaction = await this.getTransactionByUuid(uuid);
        if (quantity !== undefined) {
            transaction.quantity = quantity;
        }
        if (description !== undefined) {
            transaction.description = description;
        }
        transaction.updated_at = new Date();
        return transaction;
    }

    async deleteTransaction(uuid: string): Promise<void> {
        const index = this.transactions.findIndex(t => t.uuid === uuid);
        if (index === -1) {
            throw new Error("transaction not found");
        }
        this.transactions.splice(index, 1);
    }
}
