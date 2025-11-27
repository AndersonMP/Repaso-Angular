export class Producto {
    constructor(
        public id: number,
        public nombre: string,
        public categoriaId: number,
        public cantidad: number,
        public precio: number
    ){}
}