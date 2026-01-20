export class CreateProductDto {
    constructor(
        public name: string,
        public price: number,
        public stock: number,
        public description?: string,
        public id?: number,
    ) { }
}