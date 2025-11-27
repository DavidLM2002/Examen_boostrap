import { Routes } from '@angular/router';
import { Listado } from './features/listado/listado';
import { Detalle } from './features/detalle/detalle';
import { Home } from './features/home/home';

export const appRoutes: Routes = [
    { path: '', redirectTo: 'characters', pathMatch: 'full' },
    { path: 'characters', component: Home },
    { path: 'characters/listado', component: Listado },
    { path: 'characters/detalle', component: Detalle },
    { path: '**', redirectTo: 'characters' }
];
