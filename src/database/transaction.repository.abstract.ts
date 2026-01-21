import { Transaction } from "src/transactions/entities/transaction";
import { TransactionAction } from "src/transactions/transaction-action.enum";

export type CreateTransactionInput = {
    requestId: string;
    userId: string;
    itemId: string;
    action: TransactionAction;
    quantity: number;
    description?: string;
    eventAt: Date;
};

export type TransactionCursor = {
    date: string, //ISO
    uuid: string,
}

export abstract class TransactionRepository {
    abstract getAllTransactions(limit: number, cursor?: TransactionCursor): Promise<Transaction[]>;
    abstract getTransactionsByCreator(creator_uuid: string): Promise<Transaction[]>;
    abstract getTransactionByUuid(uuid: string): Promise<Transaction>;
    abstract createTransactionIfNotExists(input: CreateTransactionInput): Promise<Transaction>;
    abstract updateTransaction(uuid: string, quantity?: number, description?: string): Promise<Transaction>;
    abstract deleteTransaction(uuid: string): Promise<void>;
}
