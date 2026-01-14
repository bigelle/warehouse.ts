export class UpdateTransactionDto {
    quantity?: number;
    description?: string;

    constructor(quantity?: number, description?: string) {
        this.quantity = quantity;
        this.description = description;
    }
}
