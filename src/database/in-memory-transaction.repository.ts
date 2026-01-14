import { Injectable } from "@nestjs/common";
import { TransactionRepository } from "./transaction.repository.abstract";
import { Transaction } from "src/transactions/entities/transaction";
import { TransactionAction } from "src/transactions/transaction-action.enum";

@Injectable()
export class InMemoryTransactionRepository implements TransactionRepository {
    private transactions: Transaction[] = [];

    constructor() {
        this.transactions.push(
            new Transaction("seed", "seed", TransactionAction.Restock, 120, "Initial stock for Widget A"),
            new Transaction("seed", "seed", TransactionAction.Restock, 45, "Initial stock for Gizmo B"),
            new Transaction("seed", "seed", TransactionAction.Restock, 300, "Initial stock for Bolt Pack"),
        );
    }

    getAllTransactions(): Transaction[] {
        return [...this.transactions];
    }

    getTransactionsByCreator(creator_uuid: string): Transaction[] {
        return this.transactions.filter(t => t.creator_uuid === creator_uuid);
    }

    getTransactionByUuid(uuid: string): Transaction {
        const transaction = this.transactions.find(t => t.uuid === uuid);
        if (!transaction) {
            throw new Error("transaction not found");
        }
        return transaction;
    }

    createTransaction(
        creator_uuid: string,
        creator_username: string,
        action: TransactionAction,
        quantity: number,
        description: string,
    ): Transaction {
        const transaction = new Transaction(
            creator_uuid,
            creator_username,
            action,
            quantity,
            description,
        );
        this.transactions.push(transaction);
        return transaction;
    }

    updateTransaction(uuid: string, quantity?: number, description?: string): Transaction {
        const transaction = this.getTransactionByUuid(uuid);
        if (quantity !== undefined) {
            transaction.quantity = quantity;
        }
        if (description !== undefined) {
            transaction.description = description;
        }
        transaction.updated_at = new Date();
        return transaction;
    }

    deleteTransaction(uuid: string): void {
        const index = this.transactions.findIndex(t => t.uuid === uuid);
        if (index === -1) {
            throw new Error("transaction not found");
        }
        this.transactions.splice(index, 1);
    }
}
