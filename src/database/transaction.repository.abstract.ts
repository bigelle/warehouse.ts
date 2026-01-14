import { Transaction } from "src/transactions/entities/transaction";
import { TransactionAction } from "src/transactions/transaction-action.enum";

export abstract class TransactionRepository {
    abstract getAllTransactions(): Transaction[];
    abstract getTransactionsByCreator(creator_uuid: string): Transaction[];
    abstract getTransactionByUuid(uuid: string): Transaction;
    abstract createTransaction(
        creator_uuid: string,
        creator_username: string,
        action: TransactionAction,
        quantity: number,
        description: string,
    ): Transaction;
    abstract updateTransaction(uuid: string, quantity?: number, description?: string): Transaction;
    abstract deleteTransaction(uuid: string): void;
}
