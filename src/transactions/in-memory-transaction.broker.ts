import { Inject, Injectable } from "@nestjs/common";
import { TransactionBroker } from "./transaction-broker.abstract";
import { TransactionEventDto } from "./dto/transaction-event.dto";
import { TRANSACTION_REPOSITORY } from "src/database/transaction.repository.token";
import { TransactionRepository } from "src/database/transaction.repository.abstract";

@Injectable()
export class InMemoryTransactionBroker implements TransactionBroker {
    constructor(
        @Inject(TRANSACTION_REPOSITORY)
        private readonly transactions: TransactionRepository,
    ) { }

    publish(event: TransactionEventDto): void {
        setTimeout(() => {
            try {
                this.transactions.createTransaction(
                    event.creator_uuid,
                    event.creator_username,
                    event.action,
                    event.quantity,
                    event.description,
                );
            } catch (e) {
                console.error("failed to persist transaction", e);
            }
        }, 0);
    }
}
