export class CreateStayDto {
    constructor(
        public start_day: Date,
        public finish_day: Date,
        public isforDay: boolean,
        public room: number,
        public user: string,
        public observations?: string,
    ) { }
}