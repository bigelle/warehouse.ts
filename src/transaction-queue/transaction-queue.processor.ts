import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { PublishTransactionPayload, TransactionJobName } from "./types";
import { Inject, Logger, } from "@nestjs/common";
import { TRANSACTION_REPOSITORY } from "src/database/transaction.repository.token";
import { TransactionRepository } from "src/database/transaction.repository.abstract";
import { TRANSACTIONS_QUEUE } from "./transaction-queue.const";

@Processor(TRANSACTIONS_QUEUE)
export class TransactionQueueProcessor extends WorkerHost {
    constructor(
        @Inject(TRANSACTION_REPOSITORY)
        private readonly repo: TransactionRepository,
    ) {
        super()
    }

    async process(job: Job<PublishTransactionPayload, any, TransactionJobName>): Promise<any> {
        const logger = new Logger()
        if (job.name !== 'publishTransaction') {
            logger.log("got unexpected job name:", job.name)
            return
        }

        const payload = job.data;
        const eventAt = payload.createdAtISO ? new Date(payload.createdAtISO) : undefined;

        if (!eventAt) {
            throw new Error("Invalid cursor date");
        }

        if (eventAt && Number.isNaN(eventAt.getTime())) {
            throw new Error("Invalid cursor date");
        }

        logger.log("creating transaction")
        try {
            return await this.repo.createTransactionIfNotExists({
                requestId: payload.requestID,
                userId: payload.userUUID,
                itemId: payload.itemUUID,
                action: payload.action,
                quantity: payload.quantity,
                eventAt: eventAt,
            })
        } catch (e: any) {
            console.error('JOB FAILED', job.id, job.name, job.data, e);
            throw e;
        }
    }
}
