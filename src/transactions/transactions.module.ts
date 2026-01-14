import { Module } from "@nestjs/common";
import { TransactionsController } from "./transactions.controller";
import { TransactionsService } from "./transactions.service";
import { TRANSACTION_REPOSITORY } from "src/database/transaction.repository.token";
import { InMemoryTransactionRepository } from "src/database/in-memory-transaction.repository";
import { TRANSACTION_BROKER } from "./transaction-broker.token";
import { InMemoryTransactionBroker } from "./in-memory-transaction.broker";
import { AuthModule } from "src/auth/auth.module";
import { RolesGuard } from "src/roles/roles.guard";

@Module({
    controllers: [TransactionsController],
    imports: [AuthModule],
    providers: [
        TransactionsService,
        RolesGuard,
        {
            provide: TRANSACTION_REPOSITORY,
            useClass: InMemoryTransactionRepository,
        },
        {
            provide: TRANSACTION_BROKER,
            useClass: InMemoryTransactionBroker,
        },
    ],
    exports: [TRANSACTION_BROKER],
})
export class TransactionsModule { }
