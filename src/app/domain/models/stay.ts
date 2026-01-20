import { Payment } from "./payment";
import { Room } from "./room";
import { User } from "./user";

export class Stay {
    constructor(
        public id: number,
        public observations: string,
        public state: string,
        public isforDay: boolean,
        public start_day: Date,
        public finish_day: Date,
        public createdAt: Date,
        public payment: Payment,
        public room: Room,
        public user: User,
    ) { }
}