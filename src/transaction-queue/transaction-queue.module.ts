import { Module } from '@nestjs/common';
import { TransactionQueueService } from './transaction-queue.service';
import { BullModule } from '@nestjs/bullmq';
import { TransactionQueueProcessor } from './transaction-queue.processor';
import { TransactionsModule } from 'src/transactions/transactions.module';
import { TRANSACTIONS_QUEUE } from './transaction-queue.const';

@Module({
    providers: [TransactionQueueService, TransactionQueueProcessor],
    imports: [
        TransactionsModule,
        BullModule.registerQueue({
            name: TRANSACTIONS_QUEUE,
        })
    ],
    exports: [TransactionQueueService]
})
export class TransactionQueueModule { }
