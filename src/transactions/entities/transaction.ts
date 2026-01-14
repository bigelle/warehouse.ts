import { TransactionAction } from "../transaction-action.enum";

export class Transaction {
    uuid: string;
    creator_uuid: string;
    creator_username: string;
    action: TransactionAction;
    quantity: number;
    description: string;
    created_at: Date;
    updated_at: Date;

    constructor(
        creator_uuid: string,
        creator_username: string,
        action: TransactionAction,
        quantity: number,
        description: string,
    ) {
        this.uuid = crypto.randomUUID();
        this.creator_uuid = creator_uuid;
        this.creator_username = creator_username;
        this.action = action;
        this.quantity = quantity;
        this.description = description;
        this.created_at = new Date();
        this.updated_at = new Date();
    }
}
