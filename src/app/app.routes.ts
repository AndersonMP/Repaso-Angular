import { Routes } from '@angular/router';
import { Gestion } from './components/gestion/gestion';
import { Pagina404 } from './components/pagina404/pagina404';
import { ProductosContainer } from './components/productos-container/productos-container';
import { Inicio } from './components/inicio/inicio';

export const routes: Routes = [
    { path: '', redirectTo: '/inicio', pathMatch: 'full' },
    { path: 'inicio', component: Inicio },
    { path: 'gestion', component: Gestion },
    { path: 'productos', component: ProductosContainer },
    { path: '**', component: Pagina404 },
];

