export class AuthRegisterResponse {
    uuid: string
    created_at: Date

    constructor(uuid: string) {
        this.uuid = uuid
    }
}
