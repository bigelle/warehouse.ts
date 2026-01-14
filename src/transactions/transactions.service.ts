import { BadRequestException, ForbiddenException, Inject, Injectable } from "@nestjs/common";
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

    listTransactions(user: RequestUser): Transaction[] {
        return this.transactions.getAllTransactions();
    }

    getTransaction(uuid: string, user: RequestUser): Transaction {
        return this.transactions.getTransactionByUuid(uuid);
    }

    updateTransaction(uuid: string, dto: UpdateTransactionDto): Transaction {
        if (dto.quantity !== undefined && dto.quantity <= 0) {
            throw new BadRequestException("quantity must be greater than zero");
        }
        return this.transactions.updateTransaction(uuid, dto.quantity, dto.description);
    }

    deleteTransaction(uuid: string): void {
        this.transactions.deleteTransaction(uuid);
    }
}
