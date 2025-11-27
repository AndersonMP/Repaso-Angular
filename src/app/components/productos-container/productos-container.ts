import { Component } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Producto } from '../../../models/Producto';

@Component({
  selector: 'app-productos-container',
  imports: [ProductCard],
  templateUrl: './productos-container.html',
  styleUrl: './productos-container.css',
})
export class ProductosContainer {
  productos: Producto[] = [];

  ngOnInit() {
    // Inicializar con algunos productos de ejemplo
    this.productos = [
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
  }

  handleEditar(producto: Producto) {
    const index = this.productos.findIndex(p => p.id === producto.id);
    if (index !== -1) {
      this.productos[index] = producto;
    }
  }

  handleEliminar(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
  }
}

