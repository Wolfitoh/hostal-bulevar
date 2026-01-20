import { TypeUser } from "./type-user";

export class User {
    constructor(
        public name: string,
        public lastname: string,
        public user: string,
        public dni: string,
        public email: string,
        public type: TypeUser,
        public contrasena?: string,
        public uuid?: string,
    ) { }
}