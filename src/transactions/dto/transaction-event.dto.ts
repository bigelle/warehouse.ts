import { TransactionAction } from "../transaction-action.enum";

export class TransactionEventDto {
    creator_uuid: string;
    creator_username: string;
    action: TransactionAction;
    quantity: number;
    description: string;

    constructor(
        creator_uuid: string,
        creator_username: string,
        action: TransactionAction,
        quantity: number,
        description: string,
    ) {
        this.creator_uuid = creator_uuid;
        this.creator_username = creator_username;
        this.action = action;
        this.quantity = quantity;
        this.description = description;
    }
}
