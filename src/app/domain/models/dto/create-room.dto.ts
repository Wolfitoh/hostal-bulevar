export class CreateRoomDto {
    constructor(
        public description_short: string,
        public state: string,
        public rate_x_hour: number,
        public rate_x_day: number,
        public description?: string,
        public observations?: string,
        public id?: number,
        public id_rate?: number
    ) { }
}