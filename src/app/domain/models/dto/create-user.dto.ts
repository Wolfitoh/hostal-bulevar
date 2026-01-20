

export class CreateUserDto {
    constructor(
        public name: string,
        public lastname: string,
        public user: string,
        public dni: string,
        public email: string,
        public type: number,
        public password: string,
        public uuid?: string
    ) { }
}