import { TransactionAction } from "src/transactions/transaction-action.enum";

export type TransactionJobName = "publishTransaction";

export interface PublishTransactionPayload {
    userUUID: string,
    itemUUID: string,
    quantity: number,
    action: TransactionAction,
    requestID: string,
    createdAtISO: string,
}


