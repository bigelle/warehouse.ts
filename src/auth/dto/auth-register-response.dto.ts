export class AuthRegisterResponseDto {
    uuid: string
    created_at: Date

    constructor(uuid: string, created_at: Date) {
        this.uuid = uuid
        this.created_at = created_at
    }
}
