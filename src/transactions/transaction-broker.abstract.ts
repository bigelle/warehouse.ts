import { TransactionEventDto } from "./dto/transaction-event.dto";

export abstract class TransactionBroker {
    abstract publish(event: TransactionEventDto): void;
}
