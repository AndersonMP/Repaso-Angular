import { Component, effect } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Producto } from '../../../models/Producto';
import { DatosService } from '../../services/datos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos-container',
  imports: [ProductCard, CommonModule],
  templateUrl: './productos-container.html',
  styleUrl: './productos-container.css',
})
export class ProductosContainer {
  productos: Producto[] = [];

  constructor(private datosService: DatosService) {
    // Sincronizar productos del servicio usando effect
    effect(() => {
      // Leer el signal directamente para que el effect se active cuando cambie
      this.productos = this.datosService.productos();
    });
  }

  ngOnInit() {
    // Cargar productos del servicio compartido
    this.productos = this.datosService.obtenerProductos();
  }

  handleEditar(producto: Producto) {
    this.datosService.actualizarProducto(producto);
    // El effect actualizará automáticamente this.productos
  }

  handleEliminar(id: number) {
    this.datosService.eliminarProducto(id);
    // El effect actualizará automáticamente this.productos
  }
}

