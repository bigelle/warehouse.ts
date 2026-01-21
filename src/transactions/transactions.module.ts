import { Logger, Module } from "@nestjs/common";
import { TransactionsController } from "./transactions.controller";
import { TransactionsService } from "./transactions.service";
import { TRANSACTION_REPOSITORY } from "src/database/transaction.repository.token";
import { InMemoryTransactionRepository } from "src/database/in-memory-transaction.repository";
import { RolesGuard } from "src/roles/roles.guard";
import { ConfigService } from "@nestjs/config";
import { PgTransactionRepository } from "src/database/pg-transaction.repository";
import { DatabaseModule } from "src/database/database.module";
import { AuthModule } from "src/auth/auth.module";

@Module({
    controllers: [TransactionsController],
    providers: [
        TransactionsService,
        RolesGuard,
        {
            provide: TRANSACTION_REPOSITORY,
            useFactory: (
                config: ConfigService,
                pgRepo: PgTransactionRepository,
                memRepo: InMemoryTransactionRepository,
            ) => {
                const logger = new Logger('UserRepo');
                const driver = config.getOrThrow<'pg' | 'memory'>('DB_DRIVER');

                if (driver === 'pg') {
                    logger.log('Using PgUserRepository');
                    return pgRepo;
                }

                logger.warn('Using InMemoryUserRepository');
                return memRepo;
            },
            inject: [ConfigService, PgTransactionRepository, InMemoryTransactionRepository],
        }
    ],
    imports: [
        AuthModule,
        DatabaseModule,
    ],
    exports: [TransactionsService, TRANSACTION_REPOSITORY],
})
export class TransactionsModule { }
