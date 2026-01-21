import { TransactionAction } from "src/transactions/transaction-action.enum";

export class ItemWithdrawDto {
    itemUUID: string;
    quantity: number;
    action: TransactionAction;
}
