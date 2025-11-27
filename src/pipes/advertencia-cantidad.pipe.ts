import { Pipe, PipeTransform } from '@angular/core';
import { Producto } from '../models/Producto';

@Pipe({
    name: 'advertenciaCantidad',
    standalone: true
})
export class AdvertenciaCantidadPipe implements PipeTransform {

    transform(cantidad: number, producto: Producto | null): string {
        if (!producto) return '';

        const max = producto.cantidad;
        
        if (cantidad === max) {
            return `Se alcanzó el máximo permitido (${max})`;
        }

        if (cantidad === 1 && max > 1) {
            return 'La cantidad mínima es 1';
        }

        return '';
    }
}
