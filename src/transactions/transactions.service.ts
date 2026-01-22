import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { TransactionRepository } from "src/database/transaction.repository.abstract";
import { TRANSACTION_REPOSITORY } from "src/database/transaction.repository.token";
import { UpdateTransactionDto } from "./dto/update-transaction.dto";
import { UserRole } from "src/roles/role.enum";
import { Transaction } from "./entities/transaction";

export interface RequestUser {
    sub: string;
    username: string;
    role: UserRole;
}

@Injectable()
export class TransactionsService {
    constructor(
        @Inject(TRANSACTION_REPOSITORY)
        private readonly transactions: TransactionRepository,
    ) { }

    async listTransactions(user: RequestUser): Promise<Transaction[]> {
        user
        return await this.transactions.getAllTransactions(20);
    }

    async getTransaction(uuid: string, user: RequestUser): Promise<Transaction> {
        user
        return await this.transactions.getTransactionByUuid(uuid);
    }

    async updateTransaction(uuid: string, dto: UpdateTransactionDto): Promise<Transaction> {
        if (dto.quantity !== undefined && dto.quantity <= 0) {
            throw new BadRequestException("quantity must be greater than zero");
        }
        return await this.transactions.updateTransaction(uuid, dto.quantity, dto.description);
    }

    async deleteTransaction(uuid: string): Promise<void> {
        await this.transactions.deleteTransaction(uuid);
    }
}
