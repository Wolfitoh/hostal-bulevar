export class UpdateStayDto {
    constructor(
        public start_day: Date,
        public finish_day: Date,
        public isforDay: boolean,
        public room: number,
        public id: number,
        public observations?: string,
    ) { }
}