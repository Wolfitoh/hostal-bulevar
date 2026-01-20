import { Rate } from "./rate";

export class Room {
    constructor(
        public id: number,
        public description_short: string,
        public description: string,
        public state: string,
        public observations: string,
        public createdAt: Date,
        public rate: Rate,
        public photo?: string,
    ) { }
}