export class Item {
    uuid: string;
    name: string;
    description?: string;
    quantity: number;
    created_at: Date;
    updated_at: Date;

    constructor(name: string, description?: string, quantity: number = 0) {
        this.uuid = crypto.randomUUID();
        this.name = name;
        this.description = description;
        this.quantity = quantity;
        this.created_at = new Date();
        this.updated_at = new Date();
    }
}
