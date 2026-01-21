import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { PublishTransactionPayload } from './types';
import { TRANSACTIONS_QUEUE } from './transaction-queue.const';

@Injectable()
export class TransactionQueueService {
    constructor(
        @InjectQueue(TRANSACTIONS_QUEUE)
        private readonly queue: Queue,
    ) { }

    async enqueuePublishTransaction(payload: PublishTransactionPayload) {
        await this.queue.add('publishTransaction', payload, {
            jobId: payload.requestID,
            attempts: 10,
            backoff: { type: "exponential", delay: 1000 },
            removeOnComplete: true,
            removeOnFail: false
        })
    }
}
