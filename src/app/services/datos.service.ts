import { Injectable, signal } from '@angular/core';
import { Producto } from '../../models/Producto';
import { Categoria } from '../../models/Categoria';

@Injectable({
  providedIn: 'root'
})
export class DatosService {
  // Usar signals para reactividad
  private _productos = signal<Producto[]>([]);
  private _categorias = signal<Categoria[]>([]);

  // Getters públicos para leer los valores
  get productos() {
    return this._productos.asReadonly();
  }

  get categorias() {
    return this._categorias.asReadonly();
  }

  constructor() {
    this.inicializarDatos();
  }

  private inicializarDatos() {
    // Inicializar categorías
    const categoriasIniciales = [
      new Categoria(1, 'Tecnología'),
      new Categoria(2, 'Hogar'),
      new Categoria(3, 'Ropa'),
    ];
    this._categorias.set(categoriasIniciales);

    // Inicializar productos
    const productosIniciales = [
      new Producto(1, 'Laptop', 1, 5, 500),
      new Producto(2, 'Celular', 1, 5, 150),
      new Producto(3, 'Cámara', 1, 5, 125.5),
      new Producto(4, 'Cocina', 2, 3, 200),
      new Producto(5, 'Armario', 2, 2, 75),
      new Producto(6, 'Mesa', 2, 6, 50),
      new Producto(7, 'Camiseta', 3, 10, 15),
      new Producto(8, 'Pantalón', 3, 7, 35),
      new Producto(9, 'Abrigo', 3, 3, 40),
    ];
    this._productos.set(productosIniciales);
  }

  // Métodos para modificar productos
  agregarProducto(producto: Producto) {
    this._productos.update(productos => [...productos, producto]);
  }

  actualizarProducto(producto: Producto) {
    this._productos.update(productos =>
      productos.map(p => p.id === producto.id ? producto : p)
    );
  }

  eliminarProducto(id: number) {
    this._productos.update(productos => productos.filter(p => p.id !== id));
  }

  // Métodos para obtener productos
  obtenerProductos(): Producto[] {
    return this._productos();
  }

  obtenerCategorias(): Categoria[] {
    return this._categorias();
  }

  obtenerProductoPorId(id: number): Producto | undefined {
    return this._productos().find(p => p.id === id);
  }
}

