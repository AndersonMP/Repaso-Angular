import { Component, effect } from '@angular/core';
import { Categoria } from '../../../models/Categoria';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Producto } from '../../../models/Producto';
import { Productos } from '../productos/productos';
import { AdvertenciaCantidadPipe } from '../../../pipes/advertencia-cantidad.pipe';
import { DatosService } from '../../services/datos.service';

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

  constructor(private datosService: DatosService) {
    // Sincronizar datos del servicio usando effect
    effect(() => {
      // Leer los signals directamente para que el effect se active cuando cambien
      this.categorias = this.datosService.categorias();
      this.productos = this.datosService.productos();
    });
  }

  ngOnInit() {
    // Cargar datos iniciales del servicio
    this.categorias = this.datosService.obtenerCategorias();
    this.productos = this.datosService.obtenerProductos();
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
    this.datosService.agregarProducto(nuevo);
    this.productoSeleccionado = nuevo.id;
    // El effect actualizará automáticamente this.productos
  }

  handleEliminar(id: number) {
    this.datosService.eliminarProducto(id);
    this.itemsTabla = this.itemsTabla.filter(i => i.producto.id !== id);
    // El effect actualizará automáticamente this.productos
  }


}
