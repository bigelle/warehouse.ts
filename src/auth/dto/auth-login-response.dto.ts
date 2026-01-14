export class AuthLoginResponseDto {
    uuid: string;
    access_token: string;

    constructor(uuid: string, access_token: string) {
        this.uuid = uuid
        this.access_token = access_token
    }
}
