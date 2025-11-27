import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../../models/Producto';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() productos: Producto[] = [];
  @Output() editar = new EventEmitter<Producto>();
  @Output() eliminar = new EventEmitter<number>();

  editId: number | null = null;
  tempNombre: string = '';
  tempPrecio: number = 0;
  tempCantidad: number = 0;

  activarEdicion(p: Producto) {
    this.editId = p.id;
    this.tempNombre = p.nombre;
    this.tempPrecio = p.precio;
    this.tempCantidad = p.cantidad;
  }

  cancelar() {
    this.editId = null;
  }

  guardarCambios(id: number) {
    this.editar.emit({
      id,
      nombre: this.tempNombre,
      precio: this.tempPrecio,
      cantidad: this.tempCantidad,
      categoriaId: this.productos.find(p => p.id === id)!.categoriaId
    });
    this.editId = null;
  }

  eliminarProducto(id: number) {
    this.eliminar.emit(id);
  }
}
