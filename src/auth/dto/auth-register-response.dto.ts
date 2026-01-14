export class AuthRegisterResponseDto {
    uuid: string
    created_at: Date

    constructor(uuid: string) {
        this.uuid = uuid
    }
}
