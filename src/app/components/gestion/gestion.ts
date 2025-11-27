import { Component } from '@angular/core';
import { Categoria } from '../../../models/Categoria';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Producto } from '../../../models/Producto';
import { Productos } from '../productos/productos';
import { AdvertenciaCantidadPipe } from '../../../pipes/advertencia-cantidad.pipe';

@Component({
  selector: 'app-gestion',
  imports: [FormsModule, CommonModule, Productos, AdvertenciaCantidadPipe],
  templateUrl: './gestion.html',
  styleUrl: './gestion.css',
})
export class Gestion {
  categorias: Categoria[] = [];
  productos: Producto[] = [];

  categoriaSeleccionada: number = 0;
  productoSeleccionado: number = 0;
  cantidadSeleccionada: number = 1;
  itemsTabla: { producto: Producto; cantidad: number }[] = [];

  ngOnInit() {
    this.categorias = [
      new Categoria(1, 'Tecnología'),
      new Categoria(2, 'Hogar'),
      new Categoria(3, 'Ropa'),
    ];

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
    ]
  }

  ngDoCheck() {
    this.validarCantidad();
  }


  get productosFiltrados() {
    return this.productos.filter(p => p.categoriaId === this.categoriaSeleccionada);
  }

  get productoActual(): Producto | null {
    return this.productos.find(p => p.id === this.productoSeleccionado) || null;
  }

  validarCantidad() {
    if (!this.productoActual) {
      this.cantidadSeleccionada = 1;
      return;
    }

    const max = this.productoActual.cantidad;
    let valor = this.cantidadSeleccionada;

    if (!valor || valor < 1) {
      this.cantidadSeleccionada = 1;
    }
    else if (valor > max) {
      this.cantidadSeleccionada = max;
    }
  }

  handleCrear(nuevo: Producto) {
    this.productos.push(nuevo);
    this.productoSeleccionado = nuevo.id;
  }

  handleEliminar(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
    this.itemsTabla = this.itemsTabla.filter(i => i.producto.id !== id);
  }


}
