import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producto } from '../../../models/Producto';
import { CommonModule, } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos',
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {

  @Input() producto: Producto | null = null;
  @Input() cantidad: number = 1;
  @Input() categoriaId: number = 0;

  @Output() crear = new EventEmitter<Producto>();
  @Output() eliminar = new EventEmitter<number>();

  // Form crear producto
  nuevoNombre: string = '';
  nuevoPrecio: number = 0;
  nuevaCantidad: number = 1;

  get subTotal(): number {
    return this.producto ? this.producto.precio * this.cantidad : 0;
  }

  get iva(): number {
    return this.subTotal * 0.21;
  }

  get totalFinal(): number {
    return this.subTotal + this.iva;
  }

  crearProducto() {
    if (!this.categoriaId) return;

    const nuevo: Producto = {
      id: Date.now(),
      nombre: this.nuevoNombre,
      precio: this.nuevoPrecio,
      cantidad: this.nuevaCantidad,
      categoriaId: this.categoriaId
    };

    this.crear.emit(nuevo);

    // limpiar form
    this.nuevoNombre = '';
    this.nuevoPrecio = 0;
    this.nuevaCantidad = 1;
  }

  eliminarProducto() {
    if (this.producto) {
      this.eliminar.emit(this.producto.id);
    }
  }
}
